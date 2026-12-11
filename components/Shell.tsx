import Head from 'next/head'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { site } from '@/content/site'
import { display } from '@/lib/fonts'
import { mailHref } from '@/lib/mail'

const NAV = [
  { href: '/projects', label: 'Projects' },
  { href: '/about', label: 'About' },
  { href: '/resume', label: 'Resume' },
]
const SITE_URL = 'https://luisegea.com'

type ShellProps = { title?: string; path?: string; children: ReactNode; headExtra?: ReactNode }

// Page frame: meta, skip link, header over the cobalt top, footer. Words come from content/site.ts.
export function Shell({ title, path = '/', children, headExtra }: ShellProps) {
  const fullTitle = title ? `${title} · ${site.name}` : site.meta.title
  return (
    <div className={`font-root${path === '/' ? ' is-home' : ''} ${display.variable}`}>
      <Head>
        <title>{fullTitle}</title>
        <meta name="description" content={site.meta.description} />
        <link rel="canonical" href={`${SITE_URL}${path}`} />
        <meta property="og:title" content={fullTitle} />
        <meta property="og:description" content={site.meta.description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${SITE_URL}${path}`} />
        <meta property="og:image" content={`${SITE_URL}/og.png`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="theme-color" content="#1f3bff" media="(prefers-color-scheme: light)" />
        <meta name="theme-color" content="#080b20" media="(prefers-color-scheme: dark)" />
        {headExtra}
      </Head>
      <a className="skip" href="#main">Skip to content</a>
      <header className="site-head on-dark">
        <div className="wrap">
          <Link className="brand" href="/">
            <span className="brand-full">{site.name}</span>
            <span className="brand-short">{site.name.split(' ').map((w) => w[0]).join('')}<span className="sr-only"> ({site.name})</span></span>
          </Link>
          <nav aria-label="Main">
            <ul>
              {NAV.map((n) => (
                <li key={n.href} className={`nav-text nav-${n.label.toLowerCase()}`}><Link href={n.href}>{n.label}</Link></li>
              ))}
              <li><a className="btn btn-signal head-mail" href={mailHref()}>{site.buttons.email}</a></li>
            </ul>
          </nav>
        </div>
      </header>
      <main id="main">{children}</main>
      <footer className="site-foot on-dark">
        <div className="wrap">
          <span>{site.name} · {site.role}</span>
          <span>
            {NAV.map((n) => <span key={n.href}><Link href={n.href}>{n.label}</Link> · </span>)}
            {site.links.map((l, i) => (
              <span key={l.href}>{i > 0 ? ' · ' : ''}<a href={l.href}>{l.label}</a></span>
            ))}
          </span>
        </div>
      </footer>
    </div>
  )
}
