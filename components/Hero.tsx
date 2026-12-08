import Head from 'next/head'
import Link from 'next/link'
import { site } from '@/content/site'
import { mailHref } from '@/lib/mail'

// The summary's first clause is the hero line; the rest becomes the statement below (no new words).
export const [heroLine, statementRest] = (() => {
  const i = site.summary.indexOf(': ')
  return i > 0 ? [site.summary.slice(0, i) + '.', site.summary.slice(i + 2)] : [site.summary, '']
})()

// Direction C: the face and the name first. On scroll the arch opens into the office (CSS, scroll-driven).
export function Hero() {
  return (
    <section className="handoff on-dark" aria-labelledby="hero-name">
      <Head>
        {/* The portrait is the largest paint: fetch it first. */}
        <link rel="preload" as="image" type="image/avif" href="/img/portrait-640.avif" {...{ imagesrcset: '/img/portrait-420.avif 420w, /img/portrait-640.avif 640w, /img/portrait-900.avif 900w', imagesizes: '(max-width: 860px) 76vw, min(36vw, 560px)', fetchpriority: 'high' }} />
      </Head>
      <div className="stage">
        <div className="arch">
          <picture>
            <source type="image/avif" srcSet="/img/portrait-420.avif 420w, /img/portrait-640.avif 640w, /img/portrait-900.avif 900w" sizes="(max-width: 860px) 76vw, min(36vw, 560px)" />
            <img
              src="/img/portrait-640.webp"
              srcSet="/img/portrait-420.webp 420w, /img/portrait-640.webp 640w, /img/portrait-900.webp 900w"
              sizes="(max-width: 860px) 76vw, min(36vw, 560px)"
              width={640}
              height={959}
              alt={`${site.name}, smiling, in a white T-shirt`}
              {...{ fetchpriority: 'high' }}
              decoding="async"
            />
          </picture>
        </div>
        <p className="hero-meta"><strong>{site.role}</strong>{site.location}</p>
        <div className="hero-pitch">
          <p>{heroLine}</p>
          <div className="actions">
            <a className="btn btn-signal" href={mailHref()}>{site.buttons.email}</a>
            <Link className="link" href="/projects">{site.buttons.projects}</Link>
          </div>
        </div>
        <h1 id="hero-name" className="name">{site.name}</h1>
      </div>
    </section>
  )
}
