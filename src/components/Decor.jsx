export function Torii({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 120 90" aria-hidden="true" focusable="false">
      <path d="M2 20 Q60 4 118 20 L114 31 Q60 17 6 31 Z" fill="currentColor" />
      <rect x="16" y="34" width="88" height="7" fill="currentColor" />
      <rect x="53" y="22" width="14" height="13" fill="currentColor" />
      <rect x="24" y="28" width="9" height="62" fill="currentColor" />
      <rect x="87" y="28" width="9" height="62" fill="currentColor" />
    </svg>
  );
}

export function Hanko({ children, className = '' }) {
  return <span className={'hanko ' + className} aria-hidden="true">{children}</span>;
}

export function Ofuda({ text = '急急如律令' }) {
  return (
    <div className="ofuda" aria-hidden="true">
      <span className="tate">{text}</span>
      <Hanko>封</Hanko>
    </div>
  );
}

export function SideText() {
  return (
    <>
      <div className="side side-l tate" aria-hidden="true">誰かが見ている</div>
      <div className="side side-r tate" aria-hidden="true">後ろを見るな</div>
    </>
  );
}
