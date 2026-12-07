import { API_URL, MAX_LEN } from '../config.js';

export const configured = () => typeof API_URL === 'string' && API_URL.indexOf('https://') === 0 && API_URL.indexOf('PASTE') === -1;
export const len = (s) => Array.from(s).length;

export function normalize(raw) {
  return String(raw == null ? '' : raw)
    .replace(/\r\n?/g, '\n')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim();
}

function clean(p) {
  return {
    id: Number(p.id),
    name: 'annonx',
    ts: Number(p.ts) || 0,
    text: String(p.text == null ? '' : p.text).slice(0, 2000)
  };
}

async function parse(r) {
  if (!r.ok) throw new Error('HTTP ' + r.status);
  let d;
  try { d = await r.json(); } catch (e) { throw new Error('BADJSON'); }
  if (!d || d.ok !== true) throw new Error((d && d.error) || 'BAD');
  return d;
}

export async function fetchPosts(after) {
  if (!configured()) throw new Error('NOURL');
  const q = '?t=' + Date.now() + (after > 0 ? '&after=' + after : '');
  const d = await parse(await fetch(API_URL + q, { cache: 'no-store' }));
  return (Array.isArray(d.posts) ? d.posts : []).map(clean).filter((p) => p.id > 0 && p.text);
}

export async function sendPost(text) {
  if (!configured()) throw new Error('NOURL');
  const t = normalize(text);
  if (!t) throw new Error('EMPTY');
  if (len(t) > MAX_LEN) throw new Error('TOOLONG');
  const r = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ text: t })
  });
  const p = clean((await parse(r)).post || {});
  if (!(p.id > 0) || !p.text) throw new Error('BAD');
  return p;
}
