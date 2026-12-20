import { RECORD_MONTH, TOTALS } from '../data'
import { CountUp } from '../components/CountUp'

export function NumbersSlide() {
  return (
    <div className="slide-frame numbers-frame">
      <div className="col-main">
        <p className="kicker">Los grandes números</p>
        <h2 className="slide-title">2026, en modo amores</h2>
        <p className="lede">
          Del {TOTALS.from} al {TOTALS.to}. Para un grupo que «habla poco», bastante charla.
        </p>
        <div className="big-block" style={{ marginTop: 18 }}>
          <div className="big-num">
            <CountUp value={TOTALS.messages} />
          </div>
          <p className="lede" style={{ marginTop: 4 }}>
            mensajes en 2026
          </p>
        </div>
      </div>
      <div className="col-side">
        <div className="stat-card stat-days" style={{ marginTop: 14 }}>
          <b>
            <CountUp value={TOTALS.activeDays} duration={900} />
          </b>
          <span>días activos de chat</span>
        </div>
        <div className="stat-grid">
          <div className="stat-card">
            <b>
              <CountUp value={TOTALS.photos} />
            </b>
            <span>fotos</span>
          </div>
          <div className="stat-card">
            <b>
              <CountUp value={TOTALS.audios} />
            </b>
            <span>audios</span>
          </div>
          <div className="stat-card">
            <b>
              <CountUp value={TOTALS.stickers} />
            </b>
            <span>stickers</span>
          </div>
          <div className="stat-card">
            <b>
              <CountUp value={TOTALS.polls} />
            </b>
            <span>encuestas</span>
          </div>
        </div>
        <div className="bonus">
          <strong>Mes récord: {RECORD_MONTH.name}</strong>, con{' '}
          <CountUp value={RECORD_MONTH.messages} /> mensajes. El Mundial hizo lo suyo.
        </div>
      </div>
    </div>
  )
}
