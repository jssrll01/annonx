import { Ofuda } from './Decor.jsx';

export default function Rules({ onBack }) {
  return (
    <section className="rules">
      <div className="rules-row">
        <Ofuda text="急急如律令" />
        <div className="rules-col">
          <h2 className="rules-h flick">掟</h2>
          <p className="rules-en">THE RULES</p>
        </div>
        <Ofuda text="悪霊退散" />
      </div>
      <ol className="rules-list">
        <li><b>名前はない</b><span>No names. Every voice is annonx.</span></li>
        <li><b>返事はない</b><span>No replies, no reactions, no profiles.</span></li>
        <li><b>五百字</b><span>Five hundred characters, plain text only.</span></li>
        <li><b>壁は覚えている</b><span>Think before you post. The wall remembers.</span></li>
      </ol>
      <button type="button" className="btn" onClick={onBack}>戻る</button>
    </section>
  );
}
