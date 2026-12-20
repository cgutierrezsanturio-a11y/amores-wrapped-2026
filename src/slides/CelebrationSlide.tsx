import { useEffect } from 'react'
import { DINNER } from '../data'
import { burst } from '../celebrate'

type CelebrationSlideProps = {
  colors: string[]
}

export function CelebrationSlide({ colors }: CelebrationSlideProps) {
  useEffect(() => {
    burst(colors)
  }, [colors])

  return (
    <div className="slide-frame celeb-frame">
      <div className="col-main">
        <p className="kicker">Modo cena de fin de año · {DINNER.date}</p>
        <h2 className="slide-title">Juegos para cerrar el año</h2>
        <p className="lede">{DINNER.text}</p>
        <div className="bonus">Y así, con juegos y risas, los amores cierran el 2026.</div>
      </div>
      <div className="col-side chat-side">
        <div className="stack">
          {DINNER.bubbles.map((b, index) => (
            <div
              className={`bubble ${index % 2 === 1 ? 'me' : ''}`}
              key={b.text}
              style={{ animationDelay: `${0.1 + index * 0.12}s` }}
            >
              <span className="who">{b.author}</span>
              <p>{b.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
