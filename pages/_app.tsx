import '@/styles/globals.css'
import Head from 'next/head'
import { useEffect } from 'react'
import type { AppProps } from 'next/app'

// A note for technical reviewers who open DevTools (SOQ-145, FA-189). Once per page load: the
// module-level flag survives route changes and React strict mode's second effect run in dev.
// console.log only: an error or warning here would count against the site in Lighthouse.
let greeted = false

function greetConsole() {
  if (greeted) return
  greeted = true
  console.log(
    '%cHey, you opened the console. Good sign.',
    'font-size: 20px; font-weight: 700; color: #ffe14a; background: #1f3bff; padding: 6px 10px; border-radius: 4px;'
  )
  console.log(
    [
      'I build AI agents that do real work.',
      'Resume (PDF): https://luisegea.com/resume.pdf',
      'How I run coding agents, and what broke (one page, PDF): https://luisegea.com/how-i-run-coding-agents.pdf',
      'This site was built by one of my Claude Code agents and checked by another before I approved it.',
    ].join('\n')
  )
}

export default function App({ Component, pageProps }: AppProps) {
  useEffect(greetConsole, [])
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {/* Option A "L." (SOQ-151): the .ico for older browsers, the SVG for sharp tabs, phone icons. */}
        <link rel="icon" href="/favicon.ico" sizes="32x32" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
      </Head>
      <Component {...pageProps} />
    </>
  )
}
