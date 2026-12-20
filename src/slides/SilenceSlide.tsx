import { SILENCES } from '../data'
import { CountUp } from '../components/CountUp'

export function SilenceSlide() {
  return (
    <div className="slide-frame mundial-frame">
      <div>
        <p className="kicker">Para un grupo que «habla poco»…</p>
        <h2 className="slide-title">Los silencios más largos del año</h2>
      </div>
      <div className="mundial-grid">
        {SILENCES.map((s) => (
          <div className="quote-card mundial-card" key={s.from}>
            <div className="when">
              Del {s.from} al {s.to}
            </div>
            <div className="big-num" style={{ fontSize: 48, marginTop: 4 }}>
              <CountUp value={s.days} duration={800} />
              <span style={{ fontSize: 18, marginLeft: 8, fontFamily: 'var(--sans)' }}>días sin mensajes</span>
            </div>
            <p className="pause" style={{ margin: '8px 0' }}>... silencio ...</p>
            <div className="bubble me">
              <span className="who">
                {s.breaker} lo rompió · {s.to}
              </span>
              {s.lines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
