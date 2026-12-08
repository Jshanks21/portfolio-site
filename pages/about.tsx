import { Shell } from '@/components/Shell'
import { site } from '@/content/site'

export default function About() {
  return (
    <Shell title={site.sections.about}>
      <h1>{site.sections.about}</h1>
      <p>{site.summary}</p>
      <h2>{site.sections.skills}</h2>
      <dl>
        {site.skills.map((s) => (
          <div key={s.label}>
            <dt><strong>{s.label}</strong></dt>
            <dd>{s.items}</dd>
          </div>
        ))}
      </dl>
      <h2>{site.sections.path}</h2>
      <ol>
        {site.experience.map((j) => (
          <li key={j.org + j.when}>{j.role}, {j.org} <small>{j.when}</small></li>
        ))}
      </ol>
    </Shell>
  )
}
