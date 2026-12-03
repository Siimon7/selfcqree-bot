#!/bin/bash
# Build one episode: bash tools/build.sh 2   (needs episodes/ep02/{lines.txt,vo/,film.js})
set -e
N=$(printf "%02d" "$1"); ROOT=$(cd "$(dirname "$0")/.." && pwd); EP="$ROOT/episodes/ep$N"; W=/tmp/nbm-ep$N
python3 "$ROOT/tools/make_score.py" "$EP"
rm -rf "$W" && mkdir -p "$W/out" && cd "$W"
cp -r "$ROOT/engine" "$ROOT/index.html" "$ROOT/lib.js" "$ROOT/song.js" "$ROOT/package.json" . 2>/dev/null || true
cp "$EP/score.js" "$EP/film.js" . && cp -r "$EP/vo" .
node song.js
node engine/render.js stills ${STILLS:-5 30 60 90 120 150}
[ "$2" = "stills" ] && exit 0
node engine/render.js video && node engine/render.js mux
python3 "$ROOT/tools/cover.py" "$1" "${TITLE:-}" out/nbm-ep$N.mp4 "$ROOT/../../series/trading/ep$N.mp4"
