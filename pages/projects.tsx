import Head from 'next/head'
import { Shell } from '@/components/Shell'
import { Contact } from '@/components/Contact'
import { site, allBullets } from '@/content/site'
import { slug } from '@/lib/slug'
import { PROJECT_ALT, PROJECT_IMAGES } from '@/lib/projectImages'
import { PROJECT_FIGURES } from '@/lib/projectFigures'

export default function Projects() {
  const first = site.projects.map((p) => PROJECT_IMAGES[p.title]).find(Boolean)
  return (
    <Shell title={site.sections.projects} path="/projects">
      {first && (
        <Head>
          {/* The first screenshot is this page's largest paint: ask for it before the later images and the font. */}
          <link rel="preload" as="image" type="image/avif" href={`/img/${first}-640.avif`} {...{ imagesrcset: `/img/${first}-640.avif 640w, /img/${first}-1080.avif 1080w`, imagesizes: '(max-width: 900px) 92vw, 46vw', fetchpriority: 'high' }} />
        </Head>
      )}
      <section className="page-top on-dark">
        <div className="wrap"><h1 className="display">{site.sections.projects}</h1></div>
      </section>
      <div className="wrap prose">
        {site.projects.map((p, idx) => (
          <article key={p.title} id={slug(p.title)} className={`proj${PROJECT_IMAGES[p.title] || PROJECT_FIGURES[p.title] ? ' has-img' : ''}${idx % 2 ? ' media-right' : ''}`} style={{ scrollMarginTop: 90 }}>
            {PROJECT_IMAGES[p.title] && (
              <picture className="proj-img">
                <source type="image/avif" srcSet={`/img/${PROJECT_IMAGES[p.title]}-640.avif 640w, /img/${PROJECT_IMAGES[p.title]}-1080.avif 1080w`} sizes="(max-width: 900px) 92vw, 46vw" />
                <img src={`/img/${PROJECT_IMAGES[p.title]}-640.webp`} srcSet={`/img/${PROJECT_IMAGES[p.title]}-640.webp 640w, /img/${PROJECT_IMAGES[p.title]}-1080.webp 1080w`} sizes="(max-width: 900px) 92vw, 46vw" width={640} height={400} alt={PROJECT_ALT[p.title] ?? `${p.title}, a screenshot`} {...(idx === 0 ? { fetchpriority: 'high' } : { loading: 'lazy' as const, decoding: 'async' as const })} />
              </picture>
            )}
            {!PROJECT_IMAGES[p.title] && PROJECT_FIGURES[p.title] && (
              <figure className="proj-figs">
                <ul aria-label={PROJECT_FIGURES[p.title].label}>
                  {PROJECT_FIGURES[p.title].figures.map((f) => (
                    <li key={f.value}><b className="display">{f.value}</b><span>{f.text}</span></li>
                  ))}
                </ul>
                <figcaption>{PROJECT_FIGURES[p.title].caption}</figcaption>
              </figure>
            )}
            <div className="proj-text">
            <h2 className="display">{p.title}</h2>
            <p className="muted">{p.when}</p>
            <ul className="chips">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
            <ul>{p.body.map((i) => <li key={i}>{allBullets[i]}</li>)}</ul>
            {p.links && (
              <p className="links">{p.links.map((l) => <a key={l.href} className="link" href={l.href}>{l.text}</a>)}</p>
            )}
            </div>
          </article>
        ))}
      </div>
      <Contact />
    </Shell>
  )
}
