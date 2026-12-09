# How this site is judged (SOQ-145)

Fixed before the run, so the criteria and the reference cannot move after the scores are in.

## What is compared

- Ours: the pull request preview, https://deploy-preview-1--superlative-melomakarona-c055b5.netlify.app/
  pages `/`, `/about`, `/projects`, `/resume`. Ignore or block the injected Netlify toolbar (app.netlify.com).
- Hers (the reference studio site): https://aaltodigitalatelier.com/ pages `/`, `/packages`, `/social`.
- Viewports: 1440x900 and 390x844. Reduced motion checked once on each site.
- Each reviewer names the commit or deploy id it reviewed.

## Criteria (score each site 0 to 10, one sentence why)

1. First-screen impact
2. Scroll hand-off: would it film well on a laptop?
3. Typography
4. Colour
5. Spacing and rhythm
6. Motion quality and easing
7. Clarity and conversion: what he does, who it is for, what to do next
8. Readability
9. Phone layout
10. Polish details: focus, hover, alignment, broken or awkward bits
11. Inner pages

Average = mean of the eleven.

## The bar

Ours passes only if all three hold, on the medians of three fresh reviewers:
- our average is at or above hers;
- our first-screen score is at or above hers;
- our hand-off score is at or above hers.

A miss is reported as a miss.

## Rules for reviewers

- Look for yourself in a real browser; do not judge from HTML.
- Do not read earlier reviews.
- Do not copy her assets, colour or font into fixes; no heavy libraries or video in fixes.
- The first-screen words are the owner's copy desk's; say if they fail, do not rewrite them.
- No logins, forms or email.

## Other judges, run on the same commit

- Lighthouse 12, phone settings, toolbar blocked: home 5 runs, inner pages 3 runs each, medians.
  Bar: 95 or better in all four categories; largest paint under 1.5 s. SEO on the preview is capped by
  Netlify's noindex header, so SEO is also run on a local production build.
- axe-core, WCAG 2.2 AA: 0 violations on every page at both widths.
- Resume PDF (added Dec 8, after a draft title was found): `pdfinfo` on the served `/resume.pdf` shows a
  Title with no draft words ("draft", "merged", "v2", a date), and the page count is the one Luis approved.
- Header links (added Dec 8, after Resume was found hidden on phones): `scripts/check-nav.mjs <url>` must print
  PASS. Projects, About and Resume are visible in the header on `/`, `/projects`, `/about` and `/resume` at
  360, 390, 430 and 1440 px wide, at the top and after scrolling, and no page scrolls sideways. ("Email me" in
  the header may hide only while the home hero's own button is on screen.)
- Five-second test, proxy: five fresh agents see only the phone first screen and answer "What does this
  person do, and who for?"; pass at 4 of 5. The real test with five people is the owner's to run.
