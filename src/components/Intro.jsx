import { useCallback, useEffect, useState } from 'react';
import { Torii } from './Decor.jsx';

export default function Intro({ onLeave, onDone }) {
  const [out, setOut] = useState(false);
  const leave = useCallback(() => {
    setOut(true);
    onLeave();
  }, [onLeave]);

  useEffect(() => {
    const t = window.setTimeout(leave, 2600);
    return () => window.clearTimeout(t);
  }, [leave]);

  useEffect(() => {
    if (!out) return undefined;
    const t = window.setTimeout(onDone, 650);
    return () => window.clearTimeout(t);
  }, [out, onDone]);

  return (
    <div className={'intro' + (out ? ' out' : '')} onClick={leave} role="presentation">
      <div className="intro-art">
        <i className="intro-moon" />
        <Torii className="intro-torii" />
      </div>
      <div className="intro-box">
        <h2 className="intro-title">annonx</h2>
        <p className="intro-line">闇の中へ</p>
      </div>
      <span className="intro-tate tate">声なき声</span>
      <span className="intro-skip">TAP</span>
    </div>
  );
}
