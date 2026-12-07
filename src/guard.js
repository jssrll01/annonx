const root = document.documentElement;
const edit = (t) => {
  const el = t && t.nodeType === 3 ? t.parentElement : t;
  return !!el && el.tagName === 'TEXTAREA';
};
const fine = () => window.matchMedia('(pointer: fine)').matches;
const stop = (e) => { e.preventDefault(); e.stopPropagation(); };

// no framing
if (window.top !== window.self) {
  try { window.top.location.href = window.location.href; } catch (e) { root.innerHTML = ''; }
}

// no right-click / long-press menu (textarea keeps its touch menu)
document.addEventListener('contextmenu', (e) => { if (edit(e.target) && !fine()) return; stop(e); });

// no selecting, copying, dragging (textarea excluded)
document.addEventListener('selectstart', (e) => { if (!edit(e.target)) e.preventDefault(); });
['copy', 'cut', 'dragstart', 'drop'].forEach((ev) => {
  document.addEventListener(ev, (e) => { if (!edit(e.target)) e.preventDefault(); });
});

// no iOS pinch
['gesturestart', 'gesturechange', 'gestureend'].forEach((ev) => {
  document.addEventListener(ev, (e) => e.preventDefault());
});

// no console / source / save / print / zoom keys
const FKEY = /^F([1-9]|1[0-2])$/;
window.addEventListener('keydown', (e) => {
  const mod = e.ctrlKey || e.metaKey;
  const k = String(e.key || '').toLowerCase();
  const one = k.length === 1;
  let bad = FKEY.test(e.key) && e.key !== 'F5';
  if (mod && one && e.shiftKey && 'ijckm'.indexOf(k) > -1) bad = true;
  if (mod && one && e.altKey && 'ijcu'.indexOf(k) > -1) bad = true;
  if (mod && one && 'usp'.indexOf(k) > -1) bad = true;
  if (mod && (k === '+' || k === '-' || k === '=' || k === '0')) bad = true;
  if (bad) stop(e);
}, true);
window.addEventListener('wheel', (e) => { if (e.ctrlKey) e.preventDefault(); }, { passive: false });

// docked devtools size check (desktop only)
if (fine()) {
  const tick = () => {
    if (document.hidden) return;
    const open = window.outerWidth - window.innerWidth > 260 || window.outerHeight - window.innerHeight > 300;
    root.classList.toggle('ax-lock', open);
  };
  window.setInterval(tick, 1000);
  window.addEventListener('resize', tick);
}
