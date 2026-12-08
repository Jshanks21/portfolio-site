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
  display: 'swap',
  variable: '--font-body-face',
})
