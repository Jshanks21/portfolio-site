import { useEffect, useRef, useState } from 'react'
import { office } from '@/content/operation'
import { site } from '@/content/site'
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
  // A visitor can pick one desk to see only its lines; the play then runs through those lines.
  const [picked, setPicked] = useState<string | null>(null)
  const shown = office.lines.filter((l) => !picked || l.desk === picked)
  const playing = seen && !reduced && !paused

  useEffect(() => {
    if (!playing) return
    setActive((a) => (a < 0 ? 0 : a))
    const id = window.setInterval(() => setActive((a) => (a + 1) % shown.length), STEP_MS)
    return () => window.clearInterval(id)
  }, [playing, shown.length])

  const pick = (d: string | null) => { setPicked(d); setActive(reduced ? -1 : 0) }
  const activeDesk = picked ?? (active >= 0 && shown[active] ? shown[active].desk : null)
  const panel = office.lines.filter((l) => l.panel && (!picked || l.desk === picked))
  const list = useRef<HTMLOListElement>(null)

  // Keep the playing line in view inside the capped list, without moving the page.
  useEffect(() => {
    const box = list.current
    const row = box?.children[active] as HTMLElement | undefined
    if (!box || !row) return
    const top = row.offsetTop - box.offsetTop
    if (top < box.scrollTop || top + row.offsetHeight > box.scrollTop + box.clientHeight) {
      box.scrollTo({ top: Math.max(0, top - 8), behavior: reduced ? 'auto' : 'smooth' })
    }
  }, [active, reduced])

  return (
    <section ref={ref} className="office on-dark" aria-labelledby="office-title">
      <div className="wrap">
        <div className="office-head">
          <h2 id="office-title" className="display">{office.title}</h2>
          <div className="office-meta">
            <p className="updated">{office.updated}</p>
            {!reduced && (
              <button type="button" className="office-ctl" onClick={() => setPaused((p) => !p)}>
                {paused ? office.play : office.pause}
              </button>
            )}
          </div>
        </div>
        <p className="lead display">{site.statement}</p>
        <p className="legend">{office.legend}</p>
        <div className="board">
          <ul className="desks" aria-label="Show the work of one desk">
            <li>
              <button type="button" className={`desk${picked === null ? ' is-picked' : ''}`} aria-pressed={picked === null} onClick={() => pick(null)}>
                <span className="dot dot-all" aria-hidden="true" />{office.allDesks}
              </button>
            </li>
            {office.desks.map((d) => (
              <li key={d}>
                <button type="button" className={`desk${d === activeDesk ? ' is-on' : ''}${d === picked ? ' is-picked' : ''}`} aria-pressed={d === picked} onClick={() => pick(d === picked ? null : d)}>
                  <span className="dot" aria-hidden="true" />{d}
                </button>
              </li>
            ))}
          </ul>
          <ol ref={list} className="lines" tabIndex={0} aria-label={office.title} aria-live="polite" aria-atomic="false">
            {shown.map((l, i) => (
              <li key={l.text} className={`line${i === active ? ' is-on' : ''}`}>
                <span className="desk-name">{l.desk}</span>
                <span className="kind">{l.kind}</span>
                <span className="date">{l.date}</span>
                <span className="text">{l.text}</span>
              </li>
            ))}
          </ol>
          {panel.length > 0 && (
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
          )}
        </div>
      </div>
    </section>
  )
}
