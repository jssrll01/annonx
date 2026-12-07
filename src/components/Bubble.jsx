import { memo } from 'react';

const pad = (n) => (n < 10 ? '0' + n : '' + n);

function stamp(ts) {
  const d = new Date(ts);
  return d.getFullYear() + '.' + pad(d.getMonth() + 1) + '.' + pad(d.getDate()) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds());
}

function Bubble({ post, onResend }) {
  const cls = 'msg' + (post.fresh ? ' fresh' : '') + (post.tmp ? ' pending' : '') + (post.failed ? ' failed' : '');
  return (
    <article className={cls}>
      <span className="av" aria-hidden="true">匿</span>
      <div className="bub">
        <div className="bub-head">
          <span className="bub-name">{post.name}</span>
          <time className="bub-time">{stamp(post.ts)}</time>
        </div>
        <p className="bub-text">{post.text}</p>
        {post.failed && (
          <button type="button" className="bub-retry" onClick={() => onResend(post)}>届かない / tap to retry</button>
        )}
      </div>
    </article>
  );
}

export default memo(Bubble);
