import { useCallback, useEffect, useRef, useState } from 'react';
import { POLL_MS, MAX_LEN } from '../config.js';
import { fetchPosts, sendPost, normalize, len } from './api.js';
import { check, mark, lock } from './limit.js';

const KEEP = 300;
let tmpSeq = 0;

function merge(list, incoming) {
  const have = new Set(list.map((p) => p.id));
  const add = incoming.filter((p) => !have.has(p.id));
  if (!add.length) return list;
  const real = list.filter((p) => !p.tmp).concat(add).sort((a, b) => a.id - b.id);
  return real.concat(list.filter((p) => p.tmp)).slice(-KEEP);
}

export default function usePosts() {
  const [posts, setPosts] = useState([]);
  const [status, setStatus] = useState('loading');
  const [err, setErr] = useState('');
  const lastId = useRef(0);
  const busy = useRef(false);
  const alive = useRef(true);
  const seq = useRef(0);

  const apply = useCallback((incoming) => {
    if (!incoming.length) return;
    const fresh = lastId.current > 0;
    setPosts((cur) => merge(cur, incoming.map((p) => ({ ...p, fresh }))));
    lastId.current = Math.max(lastId.current, ...incoming.map((p) => p.id));
  }, []);

  const pull = useCallback(async (first) => {
    if (!first && busy.current) return;
    const my = ++seq.current;
    busy.current = true;
    try {
      const got = await fetchPosts(first ? 0 : lastId.current);
      if (!alive.current || my !== seq.current) return;
      apply(got);
      setStatus('ready');
      setErr('');
    } catch (e) {
      if (!alive.current || my !== seq.current) return;
      if (first) {
        setStatus('error');
        setErr(e && e.message ? e.message : 'ERR');
      }
    } finally {
      if (my === seq.current) busy.current = false;
    }
  }, [apply]);

  useEffect(() => {
    alive.current = true;
    pull(true);
    const tick = () => { if (!document.hidden) pull(false); };
    const iv = window.setInterval(tick, POLL_MS);
    document.addEventListener('visibilitychange', tick);
    return () => {
      alive.current = false;
      window.clearInterval(iv);
      document.removeEventListener('visibilitychange', tick);
    };
  }, [pull]);

  const reload = useCallback(() => {
    setStatus('loading');
    setErr('');
    lastId.current = 0;
    pull(true);
  }, [pull]);

  const send = useCallback(async (raw) => {
    const text = normalize(raw);
    if (!text) return { ok: false, error: 'EMPTY' };
    if (len(text) > MAX_LEN) return { ok: false, error: 'TOOLONG' };
    const id = 'tmp' + (++tmpSeq);
    setPosts((c) => c.concat({ id, key: id, tmp: true, fresh: true, name: 'annonx', ts: Date.now(), text }));
    try {
      const real = await sendPost(text);
      if (alive.current) {
        setPosts((c) => merge(c.filter((p) => p.id !== id), [{ ...real, key: id }]));
      }
      return { ok: true };
    } catch (e) {
      if (alive.current) {
        setPosts((c) => c.map((p) => (p.id === id ? { ...p, failed: true } : p)));
      }
      const code = e && e.message ? e.message : 'ERR';
      if (code === 'RATE' || code === 'LOCKED' || code === 'BUSY') lock(60000);
      return { ok: false, error: code };
    }
  }, []);

  const retry = useCallback((p) => {
    if (check()) return Promise.resolve({ ok: false, error: 'RATE' });
    mark();
    setPosts((c) => c.filter((x) => x.id !== p.id));
    return send(p.text);
  }, [send]);

  return { posts, status, err, send, retry, reload };
}
