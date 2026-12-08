import Head from 'next/head'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { site } from '@/content/site'

// Page frame for the skeleton: title, the four-page nav, and the contact footer. No styling yet (SOQ-145).
const NAV = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/projects', label: 'Projects' },
  { href: '/resume', label: 'Resume' },
]

type ShellProps = { title?: string; children: ReactNode }

export function Shell({ title, children }: ShellProps) {
  const fullTitle = title ? `${title} · ${site.name}` : site.meta.title
  return (
    <>
      <Head>
        <title>{fullTitle}</title>
        <meta name="description" content={site.meta.description} />
      </Head>
      <div className="mx-auto max-w-3xl p-6">
        <header>
          <nav aria-label="Main">
            <ul className="flex gap-4">
              {NAV.map((n) => (
                <li key={n.href}><Link href={n.href}>{n.label}</Link></li>
              ))}
            </ul>
          </nav>
        </header>
        <main className="py-8">{children}</main>
        <footer>
          <h2>{site.sections.contact}</h2>
          <p>{site.sections.contactLine}</p>
          <p><a href={`mailto:${site.email}`}>{site.email}</a></p>
          <ul>
            {site.links.map((l) => (
              <li key={l.href}><a href={l.href} aria-label={l.label}>{l.text}</a></li>
            ))}
          </ul>
        </footer>
      </div>
    </>
  )
}
