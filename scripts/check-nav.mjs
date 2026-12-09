// node scripts/check-nav.mjs <base url> — every header link visible (non-zero box, inside the viewport) at 360/390/430/1440 on every page, at the top and after scrolling.
// Needs playwright-core and a Chromium: PLAYWRIGHT_CORE=<path to playwright-core/index.mjs> CHROME=<executable>.
const { chromium } = await import(process.env.PLAYWRIGHT_CORE || 'playwright-core');
const base = process.argv[2];
const b = await chromium.launch({ executablePath: process.env.CHROME || undefined });
let bad = 0;
for (const w of [360, 390, 430, 1440]) for (const pg of ['/', '/projects', '/about', '/resume']) {
  const p = await b.newPage({ viewport: { width: w, height: 800 } });
  await p.route(/app\.netlify\.com|cdn\.segment\.com/, r => r.abort());
  await p.goto(base + pg, { waitUntil: 'networkidle' }); await p.waitForTimeout(1200);
  for (const at of ['top', 'scrolled']) {
    if (at === 'scrolled') { await p.evaluate('window.scrollTo(0, innerHeight * 2)'); await p.waitForTimeout(400); }
    const r = await p.evaluate(`[...document.querySelectorAll('.site-head a')].map(a => { const x = a.getBoundingClientRect(); const cs = getComputedStyle(a); return { t: (a.getAttribute('aria-label') || a.textContent).trim(), ok: x.width > 0 && x.height > 0 && x.right <= innerWidth + 0.5 && x.left >= -0.5 && cs.visibility !== 'hidden' && +cs.opacity > 0.05, h: Math.round(x.height) } })`);
    const miss = r.filter(x => !x.ok).map(x => x.t);
    const need = ['Projects', 'About', 'Resume'].filter(n => !r.some(x => x.t === n && x.ok));
    const overflow = await p.evaluate('document.documentElement.scrollWidth > innerWidth');
    if (need.length || overflow) bad++;
    console.log(w, pg, at, need.length ? 'MISSING ' + need.join(',') : 'ok', miss.length ? '(not shown: ' + miss.join(', ') + ')' : '', 'heights', r.map(x => x.h).join('/'), overflow ? 'PAGE OVERFLOWS' : '');
  }
  await p.close();
}
await b.close();
console.log(bad ? `FAIL ${bad}` : 'PASS');
