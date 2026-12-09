import Head from 'next/head'
import { Shell } from '@/components/Shell'
import { Contact } from '@/components/Contact'
import { site, allBullets } from '@/content/site'
import { slug } from '@/lib/slug'
import { NearPicture } from '@/components/NearPicture'
import { PROJECT_ALT, PROJECT_CAPTION, PROJECT_IMAGES, PROJECT_PAGE_IMAGES } from '@/lib/projectImages'

const media = (title: string): string | undefined => PROJECT_IMAGES[title] ?? PROJECT_PAGE_IMAGES[title]
const alt = (title: string): string => PROJECT_ALT[title] ?? `${title}, a screenshot`
const SIZES = '(max-width: 900px) 92vw, 46vw'
const set = (name: string, ext: string) => [640, 800, 1080].map((w) => `/img/${name}-${w}.${ext} ${w}w`).join(', ')

// One project screenshot. The first is the page's largest paint (high priority, preloaded above); later ones are
// fetched by NearPicture when they come near the viewport.
function ProjectPicture({ name, alt, className, first = false }: { name: string; alt: string; className?: string; first?: boolean }) {
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={set(name, 'avif')} sizes={SIZES} />
      <img src={`/img/${name}-640.webp`} srcSet={set(name, 'webp')} sizes={SIZES} width={640} height={400} alt={alt} {...(first ? { fetchpriority: 'high' } : { decoding: 'async' as const })} />
    </picture>
  )
}

export default function Projects() {
  const first = site.projects.map((p) => media(p.title)).find(Boolean)
  return (
    <Shell title={site.sections.projects} path="/projects">
      {first && (
        <Head>
          {/* The first screenshot is this page's largest paint: ask for it before the later images and the font. */}
          <link rel="preload" as="image" type="image/avif" href={`/img/${first}-640.avif`} {...{ imagesrcset: `/img/${first}-640.avif 640w, /img/${first}-800.avif 800w, /img/${first}-1080.avif 1080w`, imagesizes: '(max-width: 900px) 92vw, 46vw', fetchpriority: 'high' }} />
        </Head>
      )}
      <section className="page-top on-dark">
        <div className="wrap"><h1 className="display">{site.sections.projects}</h1></div>
      </section>
      <div className="wrap prose">
        {site.projects.map((p, idx) => (
          <article key={p.title} id={slug(p.title)} className={`proj${media(p.title) ? ' has-img' : ''}${idx % 2 ? ' media-right' : ''}`} style={{ scrollMarginTop: 90 }}>
            {media(p.title) && (
              <figure className="proj-media">
                {idx === 0 ? (
                  <ProjectPicture name={media(p.title)!} alt={alt(p.title)} className="proj-img" first />
                ) : (
                  <NearPicture className="proj-img"><ProjectPicture name={media(p.title)!} alt={alt(p.title)} /></NearPicture>
                )}
                {PROJECT_CAPTION[p.title] && <figcaption>{PROJECT_CAPTION[p.title].map((line) => <span key={line}>{line}</span>)}</figcaption>}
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
