import { Shell } from '@/components/Shell'
import { Hero } from '@/components/Hero'
import { Office } from '@/components/Office'
import { Statement } from '@/components/Statement'
import { Figures } from '@/components/Figures'
import { ProjectCards } from '@/components/ProjectCards'
import { Contact } from '@/components/Contact'
import { site } from '@/content/site'

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  jobTitle: site.role,
  url: 'https://luisegea.com',
  email: `mailto:${site.email}`,
  address: { '@type': 'PostalAddress', addressLocality: 'Las Vegas', addressRegion: 'NV', addressCountry: 'US' },
  sameAs: site.links.map((l) => l.href),
}

export default function Home() {
  return (
    <Shell headExtra={<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />}>
      <Hero />
      <Office />
      <Statement />
      <Figures />
      <ProjectCards />
      <Contact />
    </Shell>
  )
}
