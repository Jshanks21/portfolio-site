import Head from 'next/head'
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
        <div className="about-intro">
          <div className="about-arch">
            <Head>
              {/* The portrait is this page's largest paint: ask for it before the fonts (as the home hero does). */}
              <link rel="preload" as="image" type="image/avif" href="/img/portrait-420.avif" {...{ imagesrcset: '/img/portrait-420.avif 420w, /img/portrait-640.avif 640w', imagesizes: '(max-width: 720px) 60vw, 300px', fetchpriority: 'high' }} />
            </Head>
            <picture>
              <source type="image/avif" srcSet="/img/portrait-420.avif 420w, /img/portrait-640.avif 640w" sizes="(max-width: 720px) 60vw, 300px" />
              <img src="/img/portrait-420.webp" srcSet="/img/portrait-420.webp 420w, /img/portrait-640.webp 640w" sizes="(max-width: 720px) 60vw, 300px" width={420} height={629} alt={`${site.name}, smiling, in a white T-shirt`} {...{ fetchpriority: 'high' }} />
            </picture>
          </div>
          <p style={{ fontSize: 21 }}>{site.summary}</p>
        </div>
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
