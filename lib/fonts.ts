import { Anybody, Archivo } from 'next/font/google'

// The display voice (chosen by a three-font test on Dec 8: Archivo, Anybody, Unbounded). Self-hosted at build time.
export const display = Anybody({
  subsets: ['latin'],
  axes: ['wdth'],
  display: 'swap',
  // Not preloaded: the portrait is the largest paint and must get the bandwidth first.
  preload: false,
  variable: '--font-display',
})

// The body voice (the plan's pick, kept after a side-by-side with Segoe UI, Dec 8): the same everywhere,
// where the system stack is Segoe UI on Windows, SF on a Mac and DejaVu on Linux.
export const body = Archivo({
  subsets: ['latin'],
  // swap, not preloaded. Dec 8: with a preload, the 34 KB font loaded next to the 14 KB portrait and largest
  // paint went over 1.5 s; with "optional" and no preload, three reviewers saw it never render on a first visit.
  // swap shows the size-matched fallback first, then Archivo; the fallback's metrics keep the shift small.
  display: 'swap',
  preload: false,
  variable: '--font-body-face',
})
