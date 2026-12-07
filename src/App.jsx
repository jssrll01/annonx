import { useCallback, useEffect, useRef, useState } from 'react';
import Overlay from './components/Overlay.jsx';
import Header from './components/Header.jsx';
import Intro from './components/Intro.jsx';
import Rules from './components/Rules.jsx';
import Feed from './components/Feed.jsx';
import Compose from './components/Compose.jsx';
import { SideText } from './components/Decor.jsx';
import usePosts from './lib/usePosts.js';

function seen() {
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true;
    return sessionStorage.getItem('ax-intro') === '1';
  } catch (e) {
    return false;
  }
}

export default function App() {
  const [intro, setIntro] = useState(() => !seen());
  const [live, setLive] = useState(!intro);
  const [view, setView] = useState('feed');
  const [cover, setCover] = useState(false);
  const timer = useRef(0);
  const data = usePosts();

  const leave = useCallback(() => setLive(true), []);
  const endIntro = useCallback(() => {
    try { sessionStorage.setItem('ax-intro', '1'); } catch (e) { /* ignore */ }
    setIntro(false);
  }, []);

  const go = useCallback((v) => {
    if (timer.current) return;
    setCover(true);
    timer.current = window.setTimeout(() => {
      setView(v);
      setCover(false);
      timer.current = 0;
    }, 240);
  }, []);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  return (
    <div className={'app' + (live ? ' live' : '')}>
      <Overlay />
      <SideText />
      <Header view={view} onToggle={() => go(view === 'feed' ? 'rules' : 'feed')} />
      <main className="stage">
        {view === 'feed' ? (
          <div key="feed" className="page page-in">
            <Feed posts={data.posts} status={data.status} err={data.err} onReload={data.reload} onResend={data.retry} />
          </div>
        ) : (
          <div key="rules" className="page page-in">
            <Rules onBack={() => go('feed')} />
          </div>
        )}
      </main>
      {view === 'feed' && <Compose onSend={data.send} />}
      <div className={'wipe' + (cover ? ' on' : '')} aria-hidden="true" />
      {intro && <Intro onLeave={leave} onDone={endIntro} />}
    </div>
  );
}
