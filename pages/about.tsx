import { Shell } from '@/components/Shell'
import { Contact } from '@/components/Contact'
import { site } from '@/content/site'

export default function About() {
  return (
    <Shell title={site.sections.about} path="/about">
      <section className="page-top on-dark">
        <div className="wrap">
          <h1 className="display">{site.sections.about}</h1>
          <p>{site.role} · {site.location}</p>
        </div>
      </section>
      <div className="wrap prose">
        <p style={{ fontSize: 21 }}>{site.summary}</p>
        <h2 className="display">{site.sections.skills}</h2>
        <dl className="skills">
          {site.skills.map((s) => (
            <div key={s.label}><dt>{s.label}</dt><dd>{s.items}</dd></div>
          ))}
        </dl>
        <h2 className="display">{site.sections.path}</h2>
        <ol className="timeline">
          {site.experience.map((j) => (
            <li key={j.org + j.when}>
              <strong>{j.role}</strong>, {j.org}
              <div className="muted">{j.when}</div>
            </li>
          ))}
        </ol>
      </div>
      <Contact />
    </Shell>
  )
}
