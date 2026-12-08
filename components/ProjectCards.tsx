import Link from 'next/link'
import { site } from '@/content/site'
import { slug } from '@/lib/slug'

// Three cards. HolyReels is shown as its number, not its videos (no religious imagery on this page, Dec 8).
const IMAGES: Record<string, string> = {
  'Ship or Quit': 'project-shiporquit',
  'Alpha Search and AI Content Pipeline': 'project-acp',
}

export function ProjectCards() {
  const picks = site.projects.slice(0, 3)
  const hrFigure = site.figures[0]
  return (
    <section className="projects" aria-labelledby="projects-title">
      <div className="wrap">
        <h2 id="projects-title">{site.sections.projects}</h2>
        <div className="pcards">
          {picks.map((p) => {
            const img = IMAGES[p.title]
            return (
              <Link key={p.title} className="pcard" href={`/projects#${slug(p.title)}`}>
                {img ? (
                  <picture>
                    <source type="image/avif" srcSet={`/img/${img}-640.avif 640w, /img/${img}-1080.avif 1080w`} sizes="(max-width: 900px) 92vw, 33vw" />
                    <img src={`/img/${img}-640.webp`} srcSet={`/img/${img}-640.webp 640w, /img/${img}-1080.webp 1080w`} sizes="(max-width: 900px) 92vw, 33vw" width={640} height={400} alt="" loading="lazy" decoding="async" />
                  </picture>
                ) : (
                  <div className="pstat" aria-hidden="true"><b>{hrFigure.value}</b><span>{hrFigure.label}</span></div>
                )}
                <div className="pbody">
                  <h3>{p.title}</h3>
                  <p className="when">{p.when}</p>
                  <p className="stack">{p.stack.join(' · ')}</p>
                </div>
              </Link>
            )
          })}
        </div>
        <p className="more"><Link className="link" href="/projects">{site.buttons.projects}</Link></p>
      </div>
    </section>
  )
}
