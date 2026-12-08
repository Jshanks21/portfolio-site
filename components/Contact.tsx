import { site } from '@/content/site'
import { mailHref } from '@/lib/mail'

export function Contact() {
  return (
    <section className="contact on-dark" aria-labelledby="contact-title">
      <div className="wrap">
        <h2 id="contact-title" className="display">{site.sections.contact}</h2>
        <p>{site.sections.contactLine}</p>
        <a className="btn btn-signal" href={mailHref()}>{site.buttons.email}</a>
        <ul>
          {site.links.map((l) => <li key={l.href}><a className="link" href={l.href}>{l.text}</a></li>)}
          <li><a className="link" href={site.resumePdf}>{site.buttons.resume}</a></li>
        </ul>
      </div>
    </section>
  )
}
