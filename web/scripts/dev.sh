#!/bin/bash
# Local dev server on Node 24 (the system default node is 20, too old for Nuxt 4).
export PATH="$HOME/.nvm/versions/node/v24.22.1/bin:$PATH"
cd "$(dirname "$0")/.." && exec npx nuxt dev --port "${PORT:-8090}"
