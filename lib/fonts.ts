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
  // optional and not preloaded: the first visit may keep the size-matched fallback; the font is cached for the
  // next page. Text never jumps, and the largest paint (the photo) never shares the first moments with a font.
  // Measured Dec 8: with the preload, largest paint was 1.59 to 1.65 s (median, phone); the budget is 1.5 s.
  display: 'optional',
  preload: false,
  variable: '--font-body-face',
})
