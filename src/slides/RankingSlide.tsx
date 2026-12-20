import { RANKING, formatInt, formatPct } from '../data'

const MEDALS = ['🥇', '🥈', '🥉']

export function RankingSlide() {
  const max = RANKING[0].messages

  return (
    <div className="slide-frame ranking-frame">
      <div className="col-main">
        <p className="kicker">Ranking oficial · Top 3</p>
        <h2 className="slide-title">Las que más participaron</h2>
        <p className="lede">Podio del grupo en 2026, por cantidad de mensajes.</p>
      </div>
      <div className="rank-list rank-list-top3">
        {RANKING.map((row, index) => (
          <div className={`rank-row rank-row-top3${index === 0 ? ' rank-first' : ''}`} key={row.name}>
            <strong className="rank-medal">{MEDALS[index]}</strong>
            <div>
              <div className="who">{row.name}</div>
              <div className="bar-track">
                <div
                  className="bar-fill"
                  style={{
                    ['--w' as string]: `${(row.messages / max) * 100}%`,
                    animationDelay: `${index * 0.12}s`,
                  }}
                />
              </div>
            </div>
            <div className="rank-meta">
              <b>{formatInt(row.messages)}</b>
              {formatPct(row.pct)}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
