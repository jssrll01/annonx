import { useLayoutEffect, useRef, useState } from 'react';
import Bubble from './Bubble.jsx';
import { Loading, Empty, Failed } from './States.jsx';

export default function Feed({ posts, status, err, onReload, onResend }) {
  const box = useRef(null);
  const stick = useRef(true);
  const count = useRef(0);
  const [more, setMore] = useState(0);

  const onScroll = () => {
    const el = box.current;
    if (!el) return;
    stick.current = el.scrollHeight - el.scrollTop - el.clientHeight < 140;
    if (stick.current && more > 0) setMore(0);
  };

  const jump = () => {
    const el = box.current;
    if (el) el.scrollTop = el.scrollHeight;
    stick.current = true;
    setMore(0);
  };

  useLayoutEffect(() => {
    const el = box.current;
    const added = posts.length - count.current;
    const first = count.current === 0;
    count.current = posts.length;
    if (!el || added <= 0) return;
    const last = posts[posts.length - 1];
    if (first || stick.current || (last && last.tmp)) {
      el.scrollTop = el.scrollHeight;
      stick.current = true;
    } else {
      setMore((m) => m + added);
    }
  }, [posts]);

  const has = posts.length > 0;
  return (
    <div className="feed-wrap">
      <div className="feed" ref={box} onScroll={onScroll} role="log">
        {!has && status === 'loading' && <Loading />}
        {!has && status === 'error' && <Failed note={err} onRetry={onReload} />}
        {!has && status === 'ready' && <Empty />}
        {has && (
          <div className="feed-top" aria-hidden="true">ここは声なき者の壁<b>THE WALL OF THE VOICELESS</b></div>
        )}
        {has && posts.map((p) => <Bubble key={p.key || p.id} post={p} onResend={onResend} />)}
      </div>
      {more > 0 && <button type="button" className="pill" onClick={jump}>↓ 新しい声 {more}</button>}
    </div>
  );
}
