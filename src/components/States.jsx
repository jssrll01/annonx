import { Torii } from './Decor.jsx';

function Eye() {
  return (
    <svg className="eye" viewBox="0 0 100 50" aria-hidden="true" focusable="false">
      <g className="eye-lid">
        <path d="M4 25 Q50 -8 96 25 Q50 58 4 25 Z" fill="none" stroke="currentColor" strokeWidth="3" />
        <circle className="pupil" cx="50" cy="25" r="11" fill="currentColor" />
        <circle cx="46" cy="21" r="3" fill="#050203" />
      </g>
    </svg>
  );
}

export function Loading() {
  return (
    <div className="state" role="status">
      <Eye />
      <p className="st-t flick">見ている</p>
      <p className="st-s">呼んでいる... listening in the dark</p>
    </div>
  );
}

export function Empty() {
  return (
    <div className="state">
      <Torii className="st-torii" />
      <p className="st-k flick">無</p>
      <p className="st-t">誰もいない</p>
      <p className="st-s">The wall is silent. Leave the first voice.</p>
    </div>
  );
}

const NOTES = {
  NOURL: 'The database URL is not set. Set the VITE_API_URL environment variable and rebuild.'
};

export function Failed({ note, onRetry }) {
  return (
    <div className="state" role="alert">
      <Eye />
      <p className="st-t">途切れた</p>
      <p className="st-s">{NOTES[note] || 'The signal was lost (' + (note || 'unknown') + ').'}</p>
      <button type="button" className="btn" onClick={onRetry}>もう一度</button>
    </div>
  );
}
