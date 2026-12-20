import { MOMENTS } from '../data'

export function LaughsSlide() {
  return (
    <div className="slide-frame moments-frame">
      <p className="kicker">Perlitas y momentos 2026</p>
      <h2 className="slide-title">Los momentos que quedaron en el archivo</h2>
      <div className="moments-grid">
        {MOMENTS.map((m, i) => (
          <div
            className="quote-card moment-card"
            key={m.date}
            style={{ animationDelay: `${i * 0.1}s` }}
          >
            <div className="when">
              {m.emoji} {m.date} · {m.title}
            </div>
            <p style={{ marginTop: 6 }}>{m.text}</p>
            <div className="moment-quotes">
              {m.quotes.map((q) => (
                <p key={q.text}>
                  <strong>“{q.text}”</strong> <cite>— {q.author}</cite>
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
