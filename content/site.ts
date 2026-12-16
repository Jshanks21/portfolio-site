// COPY. The source of these words is Founder Advisor's file:
//   ~/code/founder-advisor/docs/research/sites-overhaul/luisegea-site.ts (copied at founder-advisor cc22ec2, 2026-12-09).
// Do not edit words here. Change them there, then run scripts/sync-words.sh.

// Every word, number and link on luisegea.com lives in this file. Founder Advisor owns it; the video desk owns the
// layout (components/, pages/, styles/). Edit words here and nothing else changes.
// Founder Advisor's version, Tue Dec 8 (FA-180): seeded by the video desk from site-resume-merged.html at 07b1e40;
// desk labels kept as words of this office; summary and description carry his 12-08 sign-off wording.
// Facts and sources: founder-advisor docs/research/sites-overhaul/luisegea-content-brief-2026-12-08.md.
// Ship or Quit is the approval hub (its README: "an agent-first operating hub") since Aug 2026. From Dec 2025 to Jul 2026
// the same repo was a Base Sepolia staking dApp, the one aicontentpipeline.com/luis still lists (git, 12-09).

export type Figure = { value: string; label: string; source: string; seed?: 'desk' }
export type Job = { org: string; orgNote?: string; role: string; when: string; where?: string; bullets: string[]; links?: { text: string; href: string }[] }
export type Project = { title: string; seed?: 'desk'; when: string; stack: string[]; body: number[]; links?: { text: string; href: string }[] }

export const site = {
  name: 'Luis Egea',
  role: 'Full-stack engineer · AI agent systems',
  // First screen, decided as one set (12-08, after the outside review and the five-second test): pitch of 8 words or
  // fewer, the audience line, one button and one link. The role line and location leave the first screen (role in
  // meta and footer, location in the contact block). Hero reads these fields; it no longer splits the summary.
  hero: {
    pitch: 'I build AI agents that do real work.',
    audience: 'For teams hiring an AI engineer, or businesses wanting agents built.',
  },
  // The short line above the office board (about 15 words; not a repeat of the board's legend).
  statement: "My own business runs on these agents every day. Here's their recent work.",
  location: 'Las Vegas, NV (remote)',
  email: 'luis@alphasearch.tech',
  links: [
    { text: 'linkedin.com/in/luis-egea', href: 'https://www.linkedin.com/in/luis-egea/', label: 'LinkedIn' },
    { text: 'github.com/Jshanks21', href: 'https://github.com/Jshanks21', label: 'GitHub' },
    { text: 'x.com/luisegea_ai', href: 'https://x.com/luisegea_ai', label: 'X' },
  ],
  resumePdf: '/resume.pdf',
  emailSubject: 'From luisegea.com',
  meta: {
    title: 'Luis Egea · Full-stack engineer · AI agent systems',
    description:
      "Luis Egea is a full-stack TypeScript engineer who runs his business on Claude Code agents through an approval hub he built, where new work waits for his sign-off. Co-founded MintGate ($1.7M raised).",
  },

  summary:
    "Full-stack TypeScript engineer and former co-founder of MintGate ($1.7M raised). I run my own business on Claude Code agents through an approval hub I built, where new work they send, post, spend or deploy waits for my sign-off.",

  // The scoreboard on the home page. Each figure carries its source and date. Numbers from the resume unless noted.
  figures: [
    { value: '5.2M+', label: 'views since March on HolyReels, a channel run on AI automation I built', source: 'HolyReels desk, Zernio read Dec 8, 2026 (5,230,039 on posts published Mar 1 to Dec 8; a floor)' },
    { value: '7', label: 'Claude Code sessions logging their work to one approval hub', source: 'Ship or Quit, Dec 2026' },
    { value: '429', label: 'commits to Ship or Quit in its first year', source: 'git, main branch, Dec 8, 2025 to Dec 7, 2026' },
    { value: '$1.7M', label: 'raised as co-founder and COO of MintGate', source: 'MintGate (MintKudos Inc.)' },
  ] as Figure[],

  buttons: { resume: 'Download resume', email: 'Email me', projects: 'See the projects' },
  sections: {
    now: 'What I build now',
    numbers: 'In numbers',
    projects: 'Selected projects',
    about: 'About',
    skills: 'Skills',
    path: 'The path here',
    contact: 'Work with me',
    contactLine: "Hiring for a full-stack role, or want agents built for your business? Email me what you're working on.",
  },

  skills: [
    { label: 'Languages and frameworks', items: 'TypeScript, JavaScript, React, Next.js, Node, Express, Tailwind, Solidity' },
    { label: 'Data and platforms', items: 'Postgres (Supabase), Vercel, Netlify, Ethers.js, web3.js' },
    { label: 'AI and agents', items: 'Claude Code (hooks, skills, MCP), LLM APIs, approval and read-back workflows, ComfyUI' },
    { label: 'Business', items: 'fundraising and investor relations, operations, SEO, Google Ads, technical and creative writing' },
  ],

  experience: [
    {
      org: 'Alpha Search LLC', role: 'Founder and engineer', when: 'Jan 2025 to now', where: 'Las Vegas, NV · remote',
      bullets: [
        "Built, with Claude Code, Ship or Quit: an approval hub (TypeScript, Next.js, Postgres on Supabase; about 430 commits since Dec 2025, the hub since Aug 2026). Seven Claude Code sessions report to it, and in one week (Dec 3 to 9, 2026) they closed 60 logged tasks. New work they send, post, spend or deploy waits there for my release; repeat work I've approved once, like a post series or a templated email, runs on its own with scripted checks.",
        'Put the rules that must not slip into hooks that check commands before they run: one scans for leaked secrets before every git push and blocks the push if it finds one, one blocks paid image and video generation calls (Fal, Kie) that skip the cost check or repeat in a loop, and one rejects an approval request too short to say what was checked.',
        "The email script won't send unless it can confirm I approved those emails; if it can't check, it sends nothing. It confirms each send by finding it in my Sent folder (over IMAP, by its Message-ID), and counts a post as booked only when the scheduler's API returns it.",
        'Run HolyReels, a Catholic content channel with 52K+ followers, on the same agents: they draft, format and schedule posts to four platforms and report on the results.',
        'Alpha Search offers small businesses the same kind of system: content operations, lead research and internal tools. Built the website audiocrispevents.com (2025) for AudioCrisp Events, a Kansas wedding DJ and photo booth business.',
      ],
    },
    {
      org: 'MintGate', orgNote: '(MintKudos Inc.)', role: 'Co-founder, COO and Software Engineer', when: 'Jul 2020 to Nov 2024', where: 'Remote',
      bullets: [
        'Raised $1.7M with our CEO and led investor relations; with the team, shipped three versions of the product: NFT content gating, a token-gated membership platform, and a white-label NFT storefront for creators and brands.',
        'Co-built token gating for ERC-20, ERC-721 and ERC-1155 tokens, and lazy-minted NFTs on the Rarible Protocol; deployed our ERC-1155 contracts on Ethereum and represented MintGate in the Rarible DAO, which gave us a grant.',
        'Built the front end with the team (React, Next.js, Ethers.js, Tailwind) and reviewed and tested back-end changes (Express, PostgreSQL).',
        'Wrote articles on token gating and NFTs and edited the weekly project updates.',
        'In 2023 we rebranded as Thrive Together, a network to help local communities connect, and tested it in Ann Arbor, MI. I also led our first AI prototypes (Stable Diffusion, ComfyUI), the start of the work I do now.',
        "Met my co-founders in the genesis Gitcoin Kernel cohort (summer 2020), joined the Tachyon Accelerator that fall (as DFAME, our name before MintGate), and incorporated MintKudos, MintGate's parent company.",
      ],
    },
    {
      org: 'Self-employed', role: 'Blockchain Developer', when: 'Sep 2019 to Jul 2020', where: 'Las Vegas, NV · remote',
      bullets: [
        'Wrote token contracts with the OpenZeppelin library: a full-featured testnet crowdsale, a simple Uniswap-style exchange for my own token, and flash-loan contracts for Aave and dYdX with other Dapp University students.',
        "Connected front ends to contracts with web3.js and Ethers.js; tested with Truffle and Ganache; integrated with DeFi protocols including Uniswap, Compound, MakerDAO's DSR, dYdX and Synthetix.",
        'Kept a public #100DaysOfCode record of teaching myself, on the OpenZeppelin forum.',
      ],
      links: [{ text: 'OpenZeppelin forum', href: 'https://forum.openzeppelin.com/t/my-coding-journey-beginner-to-pro/2390' }],
    },
    {
      org: 'Freelance', role: 'Digital Marketing Specialist', when: 'Jun 2018 to Jul 2020', where: 'Lawrence, KS and Las Vegas, NV',
      bullets: [
        'Managed and restructured Google Ads accounts: lower cost per click and more relevant traffic through keyword research, negative keywords and A/B tests.',
        'Built and ranked SEO WordPress sites through competitive keyword research, long-form content and guest-post link building; read visitor behavior in Google Analytics to tune paid and organic work.',
        'Set up lead capture on landing pages and ran email campaigns and newsletters (AWeber).',
      ],
    },
    {
      org: 'VIPKID', role: 'Online English Teacher', when: 'Jan 2018 to Jul 2020', where: 'Remote',
      bullets: [
        'Taught English to children aged 4 to 12: 2,900+ one-on-one classes to 1,400+ students, with a 5-star rating across 1,300+ parent reviews, while teaching myself to code.',
      ],
    },
  ] as Job[],

  education: [
    'B.A., The University of Kansas, 2014',
    'Level 5 TEFL Certificate, 2015',
    'Google Ads Search and Google Ads Fundamentals certificates, 2018',
    'Ivan on Tech Academy: Bitcoin & Blockchain 101, Ethereum 101, Ethereum Programming 101, Smart Contract Security 103 (2019), DeFi 101 (2020)',
  ],

  // Projects page. Bodies are the resume's own bullets (by index into allBullets); titles, dates and links follow
  // Founder Advisor's brief (sites-overhaul/luisegea-content-brief-2026-12-08.md, section 2).
  projects: [
    { title: 'Ship or Quit', when: 'Dec 2025 to now', stack: ['TypeScript', 'Next.js', 'Postgres (Supabase)', 'Claude Code'], body: [0, 1, 2],
      links: [{ text: 'shiporquit.com', href: 'https://www.shiporquit.com' }] },
    { title: 'HolyReels', when: 'Run on the same agents', stack: ['AI agents', 'TikTok', 'Facebook', 'Instagram', 'YouTube'], body: [3],
      links: [{ text: 'TikTok', href: 'https://www.tiktok.com/@holyreels333' }, { text: 'Substack', href: 'https://holyreels.substack.com' }] },
    { title: 'Alpha Search and AI Content Pipeline', when: 'Jan 2025 to now', stack: ['Content operations', 'Lead research', 'Internal tools'], body: [4],
      links: [{ text: 'alphasearch.tech', href: 'https://alphasearch.tech' }, { text: 'aicontentpipeline.com', href: 'https://www.aicontentpipeline.com' }] },
    { title: 'MintGate', when: 'Jul 2020 to Nov 2024', stack: ['React', 'Next.js', 'Ethers.js', 'Tailwind', 'Solidity'], body: [5, 6, 7, 9] },
    { title: 'Teaching myself to code, in public', when: 'Sep 2019 to Jul 2020', stack: ['Solidity', 'OpenZeppelin', 'web3.js', 'Ethers.js'], body: [10, 11, 12],
      links: [{ text: 'OpenZeppelin forum log', href: 'https://forum.openzeppelin.com/t/my-coding-journey-beginner-to-pro/2390' }] },
  ] as Project[],
}

// The projects reuse experience bullets by index across all jobs (0 to 4 Alpha Search, 5 to 9 MintGate, 10 to 12
// self-employed), so a word changed above changes on both pages.
export const allBullets: string[] = site.experience.flatMap((j) => j.bullets)
