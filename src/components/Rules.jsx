import { Ofuda } from './Decor.jsx';

const NUM = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '十一', '十二', '十三', '十四', '十五', '十六', '十七', '十八'];
const RULES = [
  ['名前はない', 'No names. Every voice is annonx.', 0],
  ['五百字', 'Five hundred characters, plain text only.', 0],
  ['壁は覚えている', 'Think before you post. The wall remembers.', 0],
  ['振り返るな', 'Do not look behind you while you type.', 1],
  ['夜に書け', 'Speak only when the house is asleep.', 0],
  ['呼ばれても答えるな', 'If the wall calls your name, do not answer.', 0],
  ['嘘は聞こえる', 'Lies are heard louder than the truth.', 0],
  ['目を閉じるな', 'Never close your eyes while you read.', 1],
  ['十三番目の声', 'The thirteenth voice is not one of us.', 0],
  ['鏡の前で読むな', 'Do not read this in front of a mirror.', 0],
  ['午前二時', 'At 2:00 AM the wall begins to answer.', 1],
  ['持ち帰るな', 'Nothing here can be copied, printed or taken with you.', 0],
  ['消そうとするな', 'Do not try to erase what you wrote.', 0],
  ['笑い声', 'If you hear laughing, it is not from your room.', 1],
  ['愛する人の名', 'Never write the name of someone you love.', 0],
  ['扉はない', 'No links. There is no door out of here.', 0],
  ['来た道を戻れ', 'Leave the way you came. Take nothing with you.', 0],
  ['見られている', 'You are not the only one reading this.', 1]
];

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
        {RULES.map((r, i) => (
          <li key={i} style={{ animationDelay: Math.min(i, 14) * 0.07 + 's' }}>
            <em className="rn">{NUM[i]}</em>
            <b className={r[2] ? 'flick' : ''} style={r[2] ? { animationDelay: -i * 0.9 + 's' } : undefined}>{r[0]}</b>
            <span>{r[1]}</span>
          </li>
        ))}
      </ol>
      <p className="rules-end flick">全て守れ。さもなくば。<b>OBEY ALL. OR ELSE.</b></p>
      <button type="button" className="btn" onClick={onBack}>戻る</button>
    </section>
  );
}
