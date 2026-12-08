import { Shell } from '@/components/Shell'
import { site } from '@/content/site'

export default function Resume() {
  return (
    <Shell title="Resume" path="/resume">
      <section className="page-top on-dark">
        <div className="wrap">
          <h1 className="display">{site.name}</h1>
          <p>{site.role} · {site.location}</p>
          <p><a className="btn btn-signal" href={site.resumePdf} style={{ marginTop: 18 }}>{site.buttons.resume}</a></p>
        </div>
      </section>
      <div className="wrap prose">
        {site.experience.map((j) => (
          <section key={j.org + j.when}>
            <h2 className="display">{j.org} {j.orgNote}</h2>
            <p className="muted">{j.role} · {j.when}{j.where ? ` · ${j.where}` : ''}</p>
            <ul>{j.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
            {j.links && <p className="links">{j.links.map((l) => <a key={l.href} className="link" href={l.href}>{l.text}</a>)}</p>}
          </section>
        ))}
        <h2 className="display">Education</h2>
        <ul>{site.education.map((e) => <li key={e}>{e}</li>)}</ul>
        <h2 className="display">{site.sections.skills}</h2>
        <ul>{site.skills.map((s) => <li key={s.label}><strong>{s.label}:</strong> {s.items}</li>)}</ul>
      </div>
    </Shell>
  )
}
