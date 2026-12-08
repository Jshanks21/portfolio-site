import { useState } from 'react'
import { site } from '@/content/site'
import { mailHref } from '@/lib/mail'

// The address is shown as text with a Copy button: a mailto link does nothing on a laptop without a mail app.
export function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }
  return (
    <section className="contact on-dark" aria-labelledby="contact-title">
      <div className="wrap">
        <h2 id="contact-title" className="display">{site.sections.contact}</h2>
        <p>{site.sections.contactLine}</p>
        <p className="where">{site.location}</p>
        <div className="mail-row">
          <a className="btn btn-signal" href={mailHref()}>{site.buttons.email}</a>
          <span className="mail-addr">{site.email}</span>
          <button type="button" className="copy" onClick={copy}>{copied ? 'Copied' : 'Copy'}</button>
          <span className="sr-only" aria-live="polite">{copied ? 'Email address copied' : ''}</span>
        </div>
        <ul>
          {site.links.map((l) => <li key={l.href}><a className="link" href={l.href}>{l.text}</a></li>)}
          <li><a className="link" href={site.resumePdf}>{site.buttons.resume}</a></li>
        </ul>
      </div>
    </section>
  )
}
