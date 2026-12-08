import { useEffect, useRef, useState } from 'react'
import { office } from '@/content/operation'
import { useInView, usePrefersReducedMotion } from '@/lib/useInView'

const STEP_MS = 2200

// Direction B in C's colours: a hand-refreshed snapshot of real work, played line by line.
// Every line is in the page as text from the server; the animation only moves the highlight.
export function Office() {
  const ref = useRef<HTMLElement>(null)
  const seen = useInView(ref, 0.25)
  const reduced = usePrefersReducedMotion()
  const [paused, setPaused] = useState(false)
  const [active, setActive] = useState(-1)
  const playing = seen && !reduced && !paused

  useEffect(() => {
    if (!playing) return
    setActive((a) => (a < 0 ? 0 : a))
    const id = window.setInterval(() => setActive((a) => (a + 1) % office.lines.length), STEP_MS)
    return () => window.clearInterval(id)
  }, [playing])

  const activeDesk = active >= 0 ? office.lines[active].desk : null
  const panel = office.lines.filter((l) => l.panel)

  return (
    <section ref={ref} className="office on-dark" aria-labelledby="office-title">
      <div className="wrap">
        <div className="office-head">
          <h2 id="office-title" className="display">{office.title}</h2>
          <p className="updated">{office.updated}</p>
        </div>
        <p className="legend">{office.legend}</p>
        <div className="board">
          <ul className="desks" aria-label="Desks">
            {office.desks.map((d) => (
              <li key={d} className={`desk${d === activeDesk ? ' is-on' : ''}`}><span className="dot" aria-hidden="true" />{d}</li>
            ))}
          </ul>
          <ol className="lines">
            {office.lines.map((l, i) => (
              <li key={l.text} className={`line${i === active ? ' is-on' : ''}`}>
                <span className="desk-name">{l.desk}</span>
                <span className="kind">{l.kind}</span>
                <span className="date">{l.date}</span>
                <span className="text">{l.text}</span>
              </li>
            ))}
          </ol>
          <aside className="panel" aria-labelledby="panel-title">
            <h3 id="panel-title">{office.panelTitle}</h3>
            {panel.map((l) => (
              <div key={l.text} className="card">
                <div className="meta"><span>{l.desk}</span><span>{l.date}</span></div>
                <p>{l.text}</p>
                <p className="tick"><span aria-hidden="true">✓ </span>{l.kind}</p>
              </div>
            ))}
          </aside>
        </div>
        {!reduced && (
          <div className="board-ctl">
            <button type="button" onClick={() => setPaused((p) => !p)} aria-pressed={paused}>
              {paused ? office.play : office.pause}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
