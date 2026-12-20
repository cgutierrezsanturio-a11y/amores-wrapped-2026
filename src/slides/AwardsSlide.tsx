import { useState } from 'react'
import { AWARDS } from '../data'

export function AwardsSlide() {
  const [open, setOpen] = useState(0)

  return (
    <div className="slide-frame awards-frame">
      <p className="kicker">Los Premios Cariñosos 2026</p>
      <h2 className="slide-title">Un premio para cada una</h2>
      <p className="lede">Tocá una tarjeta para destacarla.</p>
      <div className="award-list award-list-8">
        {AWARDS.map((award, index) => (
          <button
            className={`award-card ${open === index ? 'active' : ''}`}
            key={award.winner}
            type="button"
            onClick={() => setOpen(index)}
          >
            <span className="emoji">{award.emoji}</span>
            <span>
              <h3>{award.winner}</h3>
              <div className="winner">{award.title}</div>
              <p>{award.detail}</p>
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
