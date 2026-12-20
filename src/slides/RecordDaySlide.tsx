import { MUNDIAL } from '../data'
import { CountUp } from '../components/CountUp'

export function RecordDaySlide() {
  return (
    <div className="slide-frame mundial-frame">
      <p className="kicker">El chat en modo Mundial</p>
      <h2 className="slide-title">Cuando jugaba Argentina, el grupo se prendía</h2>
      <div className="mundial-grid">
        {MUNDIAL.map((day) => (
          <div className="quote-card mundial-card" key={day.date}>
            <div className="when">
              {day.date} · {day.title}
            </div>
            <div className="big-num" style={{ fontSize: 48, marginTop: 4 }}>
              <CountUp value={day.messages} />
              <span style={{ fontSize: 16, marginLeft: 8, fontFamily: 'var(--sans)' }}>mensajes</span>
            </div>
            <div className="stack" style={{ marginTop: 8 }}>
              {day.quotes.map((q, i) => (
                <div
                  className={`bubble ${i % 2 === 1 ? 'me' : ''}`}
                  key={q.text}
                  style={{ animationDelay: `${0.08 + i * 0.1}s` }}
                >
                  <span className="who">{q.author}</span>
                  <p>{q.text}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
