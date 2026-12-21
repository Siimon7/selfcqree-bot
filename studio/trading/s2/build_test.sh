#!/bin/bash
# Season 2 before/after test: bash s2/build_test.sh [stills|video] [times...]
set -e
ROOT=$(cd "$(dirname "$0")/.." && pwd); T="$ROOT/s2/test"; MODE=${1:-video}; shift || true
python3 "$ROOT/tools/make_score.py" "$T" && python3 "$ROOT/s2/mouth.py" "$T" 0.6
for V in ${ONLY:-old new}; do
  W=/tmp/nbm-s2-$V; rm -rf "$W" && mkdir -p "$W/out" && cd "$W"
  cp -r "$ROOT/engine" "$ROOT/index.html" "$ROOT/lib.js" "$ROOT/song.js" "$ROOT/package.json" . 2>/dev/null || true
  cp "$ROOT/s2/lib2.js" . && cp "$T/score.js" . && cp "$T/film_$V.js" film.js && cp -r "$T/vo" .
  [ "$V" = new ] && sed -i 's#<script src="lib.js"></script>#<script src="lib.js"></script>\n<script src="lib2.js"></script>#' index.html
  node song.js > /dev/null
  if [ "$MODE" = stills ]; then node engine/render.js stills "$@"; else node engine/render.js video && node engine/render.js mux; fi
done
