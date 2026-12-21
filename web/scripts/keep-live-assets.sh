#!/usr/bin/env bash
# Copy the live site's current /_nuxt/ files into the new build before it is
# published. GitHub Pages replaces every file on deploy and serves pages with
# a 10-minute cache, so a phone holding a page from the previous deploy would
# ask for script files that no longer exist and the menu, carousel and lead
# form would stop working. Keeping one deploy's worth of old assets avoids it.
# Best effort: a failure here never blocks the deploy.
set -uo pipefail
cd "$(dirname "$0")/.."

SITE="https://buffalocustomcabinets.com"
OUT=".output/public"
[ -d "$OUT/_nuxt" ] || { echo "no build output; skipping"; exit 0; }

PAGES=$(curl -fsS -m 20 "$SITE/sitemap.xml" 2>/dev/null | grep -o '<loc>[^<]*' | sed 's/<loc>//')
[ -n "$PAGES" ] || { echo "live sitemap unavailable; skipping"; exit 0; }

ASSETS=$( { for p in $PAGES; do curl -fsS -m 20 "$p" 2>/dev/null; done; } | grep -oE '/_nuxt/[A-Za-z0-9._/-]+\.(js|css)' | sort -u)
# Chunks the entry imports are only named inside the JS, so read those too
MORE=$(for a in $ASSETS; do
  if [[ "$a" == *.js ]]; then
    curl -fsS -m 20 "$SITE$a" 2>/dev/null | grep -oE '"\./[A-Za-z0-9._-]+\.(js|css)"' | tr -d '"' | sed 's#^\./#/_nuxt/#'
  fi
done | sort -u)

kept=0
for a in $(printf '%s\n%s\n' "$ASSETS" "$MORE" | sort -u); do
  [ -f "$OUT$a" ] && continue
  mkdir -p "$(dirname "$OUT$a")"
  curl -fsS -m 20 "$SITE$a" -o "$OUT$a" 2>/dev/null && kept=$((kept+1)) || rm -f "$OUT$a"
done
echo "kept $kept asset(s) from the live deploy"
exit 0
