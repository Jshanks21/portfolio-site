import Head from 'next/head'
import Link from 'next/link'
import { useEffect, useRef } from 'react'
import { site } from '@/content/site'
import { mailHref } from '@/lib/mail'


// Direction C: the face and the name first. On scroll the arch opens into the office (CSS, scroll-driven).
export function Hero() {
  const img = useRef<HTMLImageElement>(null)
  const src = useRef<HTMLSourceElement>(null)
  // On the first scroll, ask for the largest copy so the zoom stays sharp. Not earlier: a browser stops
  // measuring the largest paint at the first scroll, so the swap cannot count as a second, later paint.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!CSS.supports('animation-timeline: view()')) return
    const upgrade = () => {
      if (src.current) src.current.sizes = '1100px'
      if (img.current) img.current.sizes = '1100px'
    }
    window.addEventListener('scroll', upgrade, { once: true, passive: true })
    return () => window.removeEventListener('scroll', upgrade)
  }, [])
  return (
    <section className="handoff on-dark" aria-labelledby="hero-name">
      <Head>
        {/* The portrait is the largest paint: fetch it first. */}
        <link rel="preload" as="image" type="image/avif" href="/img/portrait-640.avif" {...{ imagesrcset: '/img/portrait-420.avif 420w, /img/portrait-640.avif 640w, /img/portrait-900.avif 900w, /img/portrait-1100.avif 1100w', imagesizes: '(max-width: 860px) 76vw, min(36vw, 560px)', fetchpriority: 'high' }} />
      </Head>
      <div className="stage">
        <div className="arch">
          <picture>
            <source ref={src} type="image/avif" srcSet="/img/portrait-420.avif 420w, /img/portrait-640.avif 640w, /img/portrait-900.avif 900w, /img/portrait-1100.avif 1100w" sizes="(max-width: 860px) 76vw, min(36vw, 560px)" />
            <img
              ref={img}
              src="/img/portrait-640.webp"
              srcSet="/img/portrait-420.webp 420w, /img/portrait-640.webp 640w, /img/portrait-900.webp 900w, /img/portrait-1100.webp 1100w"
              sizes="(max-width: 860px) 76vw, min(36vw, 560px)"
              width={640}
              height={959}
              alt={`${site.name}, smiling, in a white T-shirt`}
              {...{ fetchpriority: 'high' }}
              decoding="async"
            />
          </picture>
        </div>
        <div className="hero-pitch">
          <p>{site.hero.pitch}</p>
          <p className="aud">{site.hero.audience}</p>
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
