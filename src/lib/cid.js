const K = 'ax-cid';
let mem = '';

function make() {
  const a = new Uint8Array(12);
  window.crypto.getRandomValues(a);
  return Array.from(a, (b) => ('0' + b.toString(16)).slice(-2)).join('');
}

export function cid() {
  if (mem) return mem;
  try {
    const v = localStorage.getItem(K);
    if (v && /^[a-f0-9]{24}$/.test(v)) { mem = v; return mem; }
  } catch (e) { /* ignore */ }
  mem = make();
  try { localStorage.setItem(K, mem); } catch (e) { /* ignore */ }
  return mem;
}
