import { statementRest } from '@/components/Hero'

// The rest of the summary, revealed word by word as it scrolls past (CSS; still where unsupported).
export function Statement() {
  if (!statementRest) return null
  // Only the first sentence: how the agents work. The rest of the summary lives on the About page.
  const first = statementRest.split('. ')[0].replace(/\.$/, '') + '.'
  const text = first.charAt(0).toUpperCase() + first.slice(1)
  const words = text.split(' ')
  return (
    <section className="statement" aria-label="Summary">
      <div className="wrap">
        <p className="display">
          {words.map((w, i) => (
            <span key={i} className="w">{w}{i < words.length - 1 ? ' ' : ''}</span>
          ))}
        </p>
      </div>
    </section>
  )
}
