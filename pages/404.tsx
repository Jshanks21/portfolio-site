import Link from 'next/link'
import { Shell } from '@/components/Shell'
import { site } from '@/content/site'

export default function NotFound() {
  return (
    <Shell title="Not found" path="/404">
      <section className="page-top on-dark" style={{ minHeight: '70svh' }}>
        <div className="wrap">
          <h1 className="display">404</h1>
          <p>This page is not here.</p>
          <p><Link className="btn btn-signal" href="/" style={{ marginTop: 18 }}>{site.name}</Link></p>
        </div>
      </section>
    </Shell>
  )
}
