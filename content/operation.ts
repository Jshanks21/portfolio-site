// "My agent office, recent work": a hand-refreshed snapshot, not a live feed (SOQ-145).
// Words: Founder Advisor's marks of Dec 8 (fad-fa180-operation-lines-marks-1208). Owner of the refresh: Ship, on the
// first working day of each month; Founder Advisor marks every line before it ships. Sources are kept outside this
// repo (they include internal references), so nothing internal reaches the browser.
// Rule for every line: only Luis's own ventures; no person, client or prospect name; no prices or money; no emails,
// inbox counts, ids or refs; no outreach.

export type OfficeKind = 'Done' | 'Checked live' | 'Signed off'
export type OfficeLine = { desk: string; kind: OfficeKind; date: string; text: string; panel?: boolean }

export const office = {
  title: 'My agent office',
  updated: 'Recent work, updated Dec 8, 2026',
  legend:
    "Each desk is an AI agent (a Claude Code session) working in its own project. New work waits for my sign-off; repeat work runs under rules I've approved once.",
  panelTitle: 'Signed off',
  allDesks: 'All desks',
  pause: 'Pause',
  play: 'Play',
  desks: ['HolyReels', 'Founder Advisor', 'Ship'],
  lines: [
    { desk: 'HolyReels', kind: 'Done', date: 'Dec 6', text: "Planned next year's video calendar: dates, scripts to write and sources to check" },
    { desk: 'HolyReels', kind: 'Done', date: 'Dec 7', text: 'TikTok views for every video now re-read each hour and checked again at 48 hours' },
    { desk: 'HolyReels', kind: 'Checked live', date: 'Dec 7', text: "Last month's view forecasts scored against the real numbers: two missed, one too close to call" },
    { desk: 'HolyReels', kind: 'Signed off', date: 'Dec 7', text: 'A new cover design for the HolyReels book', panel: true },
    { desk: 'HolyReels', kind: 'Signed off', date: 'Dec 8', text: 'A free-trial membership invitation added to 8 scheduled videos for Dec 14 to 30', panel: true },
    { desk: 'HolyReels', kind: 'Done', date: 'Dec 8', text: 'Pinterest video views now included in the daily numbers' },
    { desk: 'Founder Advisor', kind: 'Checked live', date: 'Dec 7', text: 'HolyReels followers re-read from the scheduler: 52,753 across four platforms' },
    { desk: 'Ship', kind: 'Checked live', date: 'Dec 7', text: 'A change to the approval inbox confirmed on the live site after its tests passed' },
    { desk: 'Founder Advisor', kind: 'Signed off', date: 'Dec 8', text: 'New wording for aicontentpipeline.com, published and checked live', panel: true },
  ] as OfficeLine[],
}
