#!/bin/bash
# Build one episode: bash tools/build.sh 2   (needs episodes/ep02/{lines.txt,vo/,film.js})
set -e -o pipefail
N=$(printf "%02d" "$1"); ROOT=$(cd "$(dirname "$0")/.." && pwd); EP="$ROOT/episodes/ep$N"; W=/tmp/nbm-ep$N
python3 "$ROOT/tools/make_score.py" "$EP"
rm -rf "$W" && mkdir -p "$W/out" && cd "$W"
cp -r "$ROOT/engine" "$ROOT/index.html" "$ROOT/lib.js" "$ROOT/song.js" "$ROOT/package.json" . 2>/dev/null || true
cp "$EP/score.js" "$EP/film.js" . && cp -r "$EP/vo" .
node song.js
if [ "$2" = "stills" ]; then  # default: 2 frames of EVERY shot (middle, end); reports text that runs off the frame; contact sheets in out/sheets
  sed -i 's#<script src="lib.js"></script>#<script>globalThis.TEXTCHECK = new Set();</script>\n&#' index.html
  AUTO=$(python3 -c "import json; print(*[round(s['t'] + s['dur'] * f, 2) for s in json.load(open('$EP/timeline.json'))['shots'] for f in (0.55, 0.93)])")
  node engine/render.js stills ${STILLS:-$AUTO} | grep -v "^still"
  python3 "$ROOT/tools/sheets.py" out/stills out/sheets
  exit 0
fi
node engine/render.js video && node engine/render.js mux
python3 "$ROOT/tools/cover.py" "$1" "${TITLE:-}" out/nbm-ep$N.mp4 "$ROOT/../../series/trading/ep$N.mp4"
