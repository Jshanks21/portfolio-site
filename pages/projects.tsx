import { Shell } from '@/components/Shell'
import { Contact } from '@/components/Contact'
import { site, allBullets } from '@/content/site'
import { slug } from '@/lib/slug'

export default function Projects() {
  return (
    <Shell title={site.sections.projects} path="/projects">
      <section className="page-top on-dark">
        <div className="wrap"><h1 className="display">{site.sections.projects}</h1></div>
      </section>
      <div className="wrap prose">
        {site.projects.map((p) => (
          <article key={p.title} id={slug(p.title)} style={{ scrollMarginTop: 90 }}>
            <h2 className="display">{p.title}</h2>
            <p className="muted">{p.when}</p>
            <ul className="chips">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
            <ul>{p.body.map((i) => <li key={i}>{allBullets[i]}</li>)}</ul>
            {p.links && (
              <p className="links">{p.links.map((l) => <a key={l.href} className="link" href={l.href}>{l.text}</a>)}</p>
            )}
          </article>
        ))}
      </div>
      <Contact />
    </Shell>
  )
}
