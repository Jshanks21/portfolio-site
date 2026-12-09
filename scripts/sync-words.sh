#!/usr/bin/env bash
# Copies Founder Advisor's words file into content/site.ts, keeping the 3-line header.
# Usage: scripts/sync-words.sh [--check]   (--check exits 1 when the copy is out of date)
set -euo pipefail
cd "$(dirname "$0")/.."
SRC="${FA_WORDS:-$HOME/code/founder-advisor/docs/research/sites-overhaul/luisegea-site.ts}"
rev=$(git -C "$(dirname "$SRC")" log -1 --format='%h' -- "$(basename "$SRC")")
day=$(git -C "$(dirname "$SRC")" log -1 --format='%ad' --date=short -- "$(basename "$SRC")")
tmp=$(mktemp)
{
  echo "// COPY. The source of these words is Founder Advisor's file:"
  echo "//   ~/code/founder-advisor/docs/research/sites-overhaul/luisegea-site.ts (copied at founder-advisor $rev, $day)."
  echo "// Do not edit words here. Change them there, then run scripts/sync-words.sh."
  echo
  cat "$SRC"
} > "$tmp"
if [[ "${1:-}" == "--check" ]]; then
  if diff -q <(tail -n +5 "$tmp") <(tail -n +5 content/site.ts) >/dev/null; then echo "words up to date ($rev)"; rm "$tmp"; exit 0; fi
  echo "words out of date: run scripts/sync-words.sh"; rm "$tmp"; exit 1
fi
mv "$tmp" content/site.ts && echo "copied words at $rev"
