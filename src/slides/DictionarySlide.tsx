import { useState } from 'react'
import { DICTIONARY, LAUGHS } from '../data'
import { CountUp } from '../components/CountUp'

export function DictionarySlide() {
  const [popped, setPopped] = useState<string | null>(null)

  return (
    <div className="slide-frame dict-frame">
      <div className="col-main">
        <p className="kicker">Diccionario &amp; Risas 2026</p>
        <h2 className="slide-title">Las palabras de los amores</h2>
        <div className="dict-list" style={{ marginTop: 10 }}>
          {DICTIONARY.map((row) => (
            <div className="dict-row" key={row.word}>
              <div className="pills">
                <button
                  className={`pill ${popped === row.word ? 'pop' : ''}`}
                  type="button"
                  onClick={() => setPopped(row.word)}
                >
                  “{row.word}”
                </button>
              </div>
              <b>
                <CountUp value={row.count} /> {row.unit}
              </b>
              <span style={{ opacity: 0.85, fontSize: 13 }}>{row.note}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="col-side">
        <p className="lede dict-lede">
          Récord de risa ({LAUGHS.chars} caracteres) · {LAUGHS.author} · {LAUGHS.date}
        </p>
        <p className="laugh">{LAUGHS.record}</p>
        <div className="bonus">{LAUGHS.context}</div>
      </div>
    </div>
  )
}
