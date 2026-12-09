import { site } from '@/content/site'

// The mailto link. The subject ("From luisegea.com") comes from the words file when Founder Advisor adds
// emailSubject there; until then the link carries no subject.
export function mailHref(): string {
  const subject = (site as { emailSubject?: string }).emailSubject
  return subject ? `mailto:${site.email}?subject=${encodeURIComponent(subject)}` : `mailto:${site.email}`
}
