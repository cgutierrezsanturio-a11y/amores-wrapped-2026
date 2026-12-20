import { HOURS, WEEKEND, formatInt } from '../data'
import { CountUp } from '../components/CountUp'

export function ScheduleSlide() {
  const max = HOURS[0].messages

  return (
    <div className="slide-frame schedule-frame">
      <div className="col-main">
        <p className="kicker">El reloj del grupo</p>
        <h2 className="slide-title">La tarde es la hora de los amores</h2>
        <p className="lede">Los tres horarios con más mensajes del año:</p>
        <div className="stack" style={{ marginTop: 12 }}>
          {HOURS.map((slot, index) => (
            <div className="rank-row" key={slot.hour} style={{ gridTemplateColumns: '1fr auto' }}>
              <div>
                <div className="who">{slot.hour}</div>
                <div className="bar-track">
                  <div
                    className="bar-fill"
                    style={{
                      ['--w' as string]: `${(slot.messages / max) * 100}%`,
                      animationDelay: `${index * 0.08}s`,
                    }}
                  />
                </div>
              </div>
              <div className="rank-meta">
                <b>{formatInt(slot.messages)}</b>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="col-side">
        <p className="lede">Reinas del finde:</p>
        <div className="stat-grid">
          {WEEKEND.map((d) => (
            <div className="stat-card" key={d.day}>
              <b>
                <CountUp value={d.messages} />
              </b>
              <span>mensajes los {d.day}</span>
            </div>
          ))}
        </div>
        <div className="bonus">
          Sábados y domingos son los dos días con más mensajes del año. El grupo se guarda la charla para el finde.
        </div>
      </div>
    </div>
  )
}
