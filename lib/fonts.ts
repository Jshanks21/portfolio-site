import { Anybody } from 'next/font/google'

// The display voice (chosen by a three-font test on Dec 8: Archivo, Anybody, Unbounded). Self-hosted at build time.
export const display = Anybody({
  subsets: ['latin'],
  axes: ['wdth'],
  display: 'swap',
  // Not preloaded: the portrait is the largest paint and must get the bandwidth first.
  preload: false,
  variable: '--font-display',
})

// Body text uses the system font stack (Segoe UI on Windows, SF on a Mac), on evidence from Dec 8. Archivo was
// tried three ways on the preview: preloaded, it pushed the largest paint past 1.5 s; "optional" without a
// preload, three reviewers saw it never render; "swap" without a preload, it shifted /resume (CLS 0.215).
