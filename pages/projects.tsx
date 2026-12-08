import { Shell } from '@/components/Shell'
import { site, allBullets } from '@/content/site'
import { slug } from '@/lib/slug'

export default function Projects() {
  return (
    <Shell title={site.sections.projects}>
      <h1>{site.sections.projects}</h1>
      {site.projects.map((p) => (
        <article key={p.title} id={slug(p.title)}>
          <h2>{p.title}</h2>
          <p><small>{p.when}</small></p>
          <p>{p.stack.join(' · ')}</p>
          <ul>
            {p.body.map((i) => <li key={i}>{allBullets[i]}</li>)}
          </ul>
          {p.links && (
            <p className="flex gap-4">
              {p.links.map((l) => <a key={l.href} href={l.href}>{l.text}</a>)}
            </p>
          )}
        </article>
      ))}
    </Shell>
  )
}
