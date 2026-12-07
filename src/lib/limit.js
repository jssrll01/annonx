const WIN = 60000;
const MAX = 5;
const GAP = 3000;
let hits = [];
let lockUntil = 0;

export function check() {
  const now = Date.now();
  if (now < lockUntil) return '封印中 ' + Math.ceil((lockUntil - now) / 1000) + 's';
  hits = hits.filter((t) => now - t < WIN);
  if (hits.length && now - hits[hits.length - 1] < GAP) return '待て / slow down';
  if (hits.length >= MAX) {
    lockUntil = now + 30000;
    return '封印中 30s';
  }
  return '';
}

export function mark() { hits.push(Date.now()); }
export function lock(ms) { lockUntil = Date.now() + ms; }
