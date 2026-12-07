import { useCallback, useEffect, useRef, useState } from 'react';
import { MAX_LEN } from '../config.js';
import { len, normalize, hasLink } from '../lib/api.js';
import { check, mark } from '../lib/limit.js';

export default function Compose({ onSend }) {
  const [val, setVal] = useState('');
  const [note, setNote] = useState('');
  const [bad, setBad] = useState(false);
  const ta = useRef(null);
  const tm = useRef(0);
  const n = len(val);
  const empty = normalize(val).length === 0;

  useEffect(() => () => window.clearTimeout(tm.current), []);

  const bump = useCallback((msg) => {
    setNote(msg);
    setBad(true);
    window.clearTimeout(tm.current);
    tm.current = window.setTimeout(() => setBad(false), 420);
  }, []);

  const submit = useCallback(() => {
    const t = normalize(val);
    if (!t) { bump('空っぽ / nothing to say'); return; }
    if (len(t) > MAX_LEN) { bump('五百字まで'); return; }
    if (hasLink(t)) { bump('扉はない / no links'); return; }
    const wait = check();
    if (wait) { bump(wait); return; }
    mark();
    setVal('');
    setNote('');
    if (ta.current) ta.current.focus();
    onSend(t);
  }, [val, onSend, bump]);

  const onChange = (e) => {
    const v = e.target.value.replace(/\r\n?/g, '\n');
    const cps = Array.from(v);
    if (cps.length > MAX_LEN) {
      setVal(cps.slice(0, MAX_LEN).join(''));
      bump('五百字まで / 500 max');
    } else {
      setVal(v);
      if (note) setNote('');
    }
  };

  const onKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing && window.matchMedia('(pointer: fine)').matches) {
      e.preventDefault();
      submit();
    }
  };

  return (
    <footer className="cmp">
      <i className="meter" style={{ transform: 'scaleX(' + Math.min(1, n / MAX_LEN) + ')' }} />
      <div className={'cmp-row' + (bad ? ' bad' : '')}>
        <div className="grow" data-v={val}>
          <textarea
            ref={ta}
            rows={1}
            value={val}
            onChange={onChange}
            onKeyDown={onKey}
            placeholder="闇に声を残す..."
            aria-label="Message"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
          />
        </div>
        <button type="button" className="send" disabled={empty} onClick={submit} aria-label="Send">送</button>
      </div>
      <div className="cmp-meta">
        <span>{note}</span>
        <span className={'count' + (n >= 450 ? ' hot flick' : '')}>{n}/{MAX_LEN}</span>
      </div>
      <p className="foot">此処に名はない</p>
    </footer>
  );
}
