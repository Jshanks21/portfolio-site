import Link from 'next/link'
import { Shell } from '@/components/Shell'
import { site } from '@/content/site'
import { slug } from '@/lib/slug'

export default function Home() {
  return (
    <Shell>
      <section>
        <h1>{site.name}</h1>
        <p>{site.role}</p>
        <p>{site.location}</p>
        <p>{site.summary}</p>
        <p className="flex gap-4">
          <a href={`mailto:${site.email}`}>{site.buttons.email}</a>
          <a href={site.resumePdf}>{site.buttons.resume}</a>
          <Link href="/projects">{site.buttons.projects}</Link>
        </p>
      </section>
      <section>
        <h2>{site.sections.numbers}</h2>
        <ul>
          {site.figures.map((f) => (
            <li key={f.label}>
              <strong>{f.value}</strong> {f.label} <small>({f.source})</small>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2>{site.sections.projects}</h2>
        <ul>
          {site.projects.slice(0, 3).map((p) => (
            <li key={p.title}><Link href={`/projects#${slug(p.title)}`}>{p.title}</Link> <small>{p.when}</small></li>
          ))}
        </ul>
      </section>
    </Shell>
  )
}

