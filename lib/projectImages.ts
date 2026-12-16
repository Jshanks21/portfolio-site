// Screenshots for the projects that have one (encoded by scripts/images.mjs). Others are shown as text.
// Alt text where a project's image needs its own words (Founder Advisor's); others read "<title>, a screenshot".
export const PROJECT_ALT: Record<string, string> = {
  MintGate: "MintGate's token-gated community app on desktop and phone screens",
  HolyReels: 'The HolyReels TikTok profile sorted by most popular: 22.6K followers, 177.4K likes, and its six most-watched videos, from 76K to 219K views.',
}

// Captions under a project image, one entry per line (Founder Advisor's words). HolyReels: the view counts are
// here as text because in the six-video screenshot they are under 5 px high (measured Dec 8).
export const PROJECT_CAPTION: Record<string, string[]> = {
  HolyReels: [
    'HolyReels on TikTok, run on AI automation I built: 22.6K of its 52K+ followers across four platforms.',
    'Most-watched: 219K, 194K, 106K, 102K, 82K and 76K views (Dec 8, 2026).',
  ],
}

// Images for the Projects page only (none at present; every image is on both pages).
export const PROJECT_PAGE_IMAGES: Record<string, string> = {}

// Images on the home page cards and the Projects page. HolyReels: Luis's own screenshot of the TikTok profile,
// Dec 8 2026, cropped to the profile and the first row of six videos; the owner buttons are blacked out. On the
// home page since Dec 14, by Luis's choice (SOQ-174); before that the home card showed the name only.
export const PROJECT_IMAGES: Record<string, string> = {
  'Ship or Quit': 'project-shiporquit',
  HolyReels: 'project-holyreels',
  'Alpha Search and AI Content Pipeline': 'project-acp',
  MintGate: 'project-mintgate',
}
