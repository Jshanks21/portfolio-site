import { Shell } from '@/components/Shell'
import { site } from '@/content/site'

export default function Resume() {
  return (
    <Shell title="Resume">
      <h1>{site.name}</h1>
      <p>{site.role} · {site.location}</p>
      <p><a href={site.resumePdf}>{site.buttons.resume}</a></p>
      {site.experience.map((j) => (
        <section key={j.org + j.when}>
          <h2>{j.org} {j.orgNote}</h2>
          <p>{j.role} · {j.when}{j.where ? ` · ${j.where}` : ''}</p>
          <ul>
            {j.bullets.map((b) => <li key={b}>{b}</li>)}
          </ul>
          {j.links && (
            <p>{j.links.map((l) => <a key={l.href} href={l.href}>{l.text}</a>)}</p>
          )}
        </section>
      ))}
      <h2>Education</h2>
      <ul>
        {site.education.map((e) => <li key={e}>{e}</li>)}
      </ul>
      <h2>{site.sections.skills}</h2>
      <ul>
        {site.skills.map((s) => <li key={s.label}><strong>{s.label}:</strong> {s.items}</li>)}
      </ul>
    </Shell>
  )
}
