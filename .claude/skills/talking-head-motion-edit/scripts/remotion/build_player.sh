#!/usr/bin/env bash
# Build a scrubbable Remotion Player page for a client composition, ready to publish as an artifact.
# Usage (from remotion/): bash ../.claude/skills/talking-head-motion-edit/scripts/remotion/build_player.sh src/clients/<project>/player.tsx OUT_DIR
set -e
ENTRY=$1; OUT=$2
mkdir -p "$OUT/fonts" "$OUT/clients"
npx esbuild "$ENTRY" --bundle --minify --format=iife --outdir="$OUT" --entry-names=app --define:process.env.NODE_ENV='"production"'
cp public/fonts/*.woff2 "$OUT/fonts/"
cp -r public/clients/. "$OUT/clients/"
cat > "$OUT/index.html" <<'HTML'
<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Preview player</title><link rel="stylesheet" href="app.css"><script>window.__ASSET_BASE='./';</script>
<style>body{margin:0;background:#f7f6f4;font:15px/1.6 system-ui,sans-serif}#app{max-width:420px;margin:24px auto}</style>
</head><body><div id="app"></div><script src="app.js"></script></body></html>
HTML
echo "Player built in $OUT (keep the existing index.html if you customised it)."
