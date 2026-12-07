import { Torii } from './Decor.jsx';

export default function Header({ view, onToggle }) {
  const feed = view === 'feed';
  return (
    <header className="hdr">
      <div className="hdr-torii"><Torii /></div>
      <div className="hdr-mid">
        <h1 className="logo"><span>ann</span><span className="flick">o</span><span>nx</span></h1>
        <p className="hdr-sub">匿名<i>·</i>名もなき声<i>·</i>アノニマス</p>
      </div>
      <button type="button" className="btn-ofuda" onClick={onToggle} aria-label={feed ? 'Open the rules' : 'Back to the wall'}>
        <span className="tate">{feed ? '掟' : '戻る'}</span>
      </button>
    </header>
  );
}
