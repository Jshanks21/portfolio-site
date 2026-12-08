import { Anybody } from 'next/font/google'

// The display voice (chosen by a three-font test on Dec 8: Archivo, Anybody, Unbounded). Self-hosted at build time.
// Body text uses the system font stack, so it costs nothing to load.
export const display = Anybody({
  subsets: ['latin'],
  axes: ['wdth'],
  display: 'swap',
  // Not preloaded: the portrait is the largest paint and must get the bandwidth first.
  preload: false,
  variable: '--font-display',
})
