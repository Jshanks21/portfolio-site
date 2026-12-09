import { useEffect, useRef, useState } from 'react'
import { site } from '@/content/site'
import { useInView, usePrefersReducedMotion } from '@/lib/useInView'

// Splits '52K+' or '$1.7M' into prefix, number and suffix, so the number can count up once.
function parts(v: string) {
  const m = v.match(/^([^0-9]*)([0-9.,]+)(.*)$/)
  if (!m) return null
  const n = parseFloat(m[2].replace(/,/g, ''))
  const decimals = (m[2].split('.')[1] || '').length
  return { pre: m[1], n, decimals, post: m[3] }
}

function Counter({ value, run }: { value: string; run: boolean }) {
  const p = parts(value)
  const [shown, setShown] = useState(value)
  useEffect(() => {
    if (!run || !p) return
    const t0 = performance.now()
    const dur = 900
    let raf = 0
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / dur)
      const e = 1 - Math.pow(1 - k, 3)
      setShown(`${p.pre}${(p.n * e).toFixed(p.decimals)}${p.post}`)
      if (k < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [run])
  return (
    <span className="num">
      <span aria-hidden="true">{shown}</span>
      <span className="sr-only">{value}</span>
    </span>
  )
}

export function Figures() {
  const ref = useRef<HTMLElement>(null)
  const seen = useInView(ref, 0.4)
  const reduced = usePrefersReducedMotion()
  return (
    <section ref={ref} className="figures" aria-labelledby="figures-title">
      <div className="wrap">
        <h2 id="figures-title">{site.sections.numbers}</h2>
        <div className="figs">
          {site.figures.map((f) => (
            <div key={f.label} className="fig">
              <Counter value={f.value} run={seen && !reduced} />
              <p>{f.label}</p>
              <small>{f.source}</small>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
