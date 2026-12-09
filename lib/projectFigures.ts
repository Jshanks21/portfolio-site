// Projects shown as figures instead of an image. Words and numbers are Founder Advisor's, from the HolyReels
// desk's own reads (hub note master-copy-soq145-fad-holyreels-figure-block-1208, Dec 8 2026).
export type ProjectFigures = { label: string; figures: { value: string; text: string }[]; caption: string }

export const PROJECT_FIGURES: Record<string, ProjectFigures> = {
  HolyReels: {
    label: 'HolyReels in numbers',
    figures: [
      { value: '52K+', text: 'followers on four platforms' },
      { value: '5.2M+', text: 'views since March 2026' },
      { value: '2,919', text: 'posts since March 2026' },
    ],
    caption: 'HolyReels, run on my agents. Figures as of Dec 8, 2026.',
  },
}
