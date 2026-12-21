#!/usr/bin/env bash
# Ping IndexNow (Bing, Yandex, Seznam, Naver) with every URL in the live
# sitemap so they re-crawl soon after a deploy.
#
# The key file is public/<key>.txt (served at the site root). The key is
# read from that file, so no env var is needed.
#
# Usage:  bash scripts/indexnow-ping.sh
set -euo pipefail
cd "$(dirname "$0")/.."

SITE="https://buffalocustomcabinets.com"
KEY_FILE=$(ls public/ | grep -E '^[0-9a-f]{32}\.txt$' | head -1)
[ -n "$KEY_FILE" ] || { echo "ERROR: no IndexNow key file in public/. Run generate-indexnow-key.sh."; exit 1; }
KEY="${KEY_FILE%.txt}"

URLS=$(curl -fsS "$SITE/sitemap.xml" | grep -o '<loc>[^<]*' | sed 's/<loc>//' | python3 -c 'import json,sys; print(json.dumps([l.strip() for l in sys.stdin if l.strip()]))')
COUNT=$(echo "$URLS" | python3 -c 'import json,sys; print(len(json.load(sys.stdin)))')

echo "==> Pinging IndexNow with $COUNT URLs"
curl -sS -o /dev/null -w "HTTP %{http_code}\n" -X POST "https://api.indexnow.org/indexnow" \
  -H "Content-Type: application/json; charset=utf-8" \
  -d "{\"host\":\"buffalocustomcabinets.com\",\"key\":\"$KEY\",\"keyLocation\":\"$SITE/$KEY.txt\",\"urlList\":$URLS}"
