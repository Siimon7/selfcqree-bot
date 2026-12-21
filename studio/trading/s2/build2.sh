#!/bin/bash
# Season 2 build. Episode:  SEASON=2 TITLE="..." bash s2/build2.sh s2/episodes/ep01 1          (-> series/trading/s2ep01.mp4)
#                 Stills:   bash s2/build2.sh s2/episodes/ep01 1 stills 5 30 60 ...
#                 Test clip (no end card, no title card): TEST=1 bash s2/build2.sh s2/test2 0 [stills ...]
# Needs DIR/{lines.txt, vo/NN.wav, film.js}. lines.txt tags as season 1 plus [amb:warehouse|kitchen|street|hall|screen|none].
set -e
ROOT=$(cd "$(dirname "$0")/.." && pwd); EP=$(cd "$1" && pwd); N=$(printf "%02d" "$2"); MODE=${3:-video}; shift 3 2>/dev/null || shift $#
S=${SEASON:-2}; NAME=$(basename "$EP"); W=/tmp/nbm-s2-$NAME
python3 "$ROOT/tools/make_score.py" "$EP"
if [ -n "$TEST" ]; then python3 "$ROOT/s2/mouth.py" "$EP" 0.6; else python3 "$ROOT/s2/mouth.py" "$EP"; fi
rm -rf "$W" && mkdir -p "$W/out" && cd "$W"
cp -r "$ROOT/engine" "$ROOT/index.html" "$ROOT/lib.js" "$ROOT/song.js" "$ROOT/package.json" . 2>/dev/null || true
cp "$ROOT/s2/lib2.js" . && cp "$EP/score.js" "$EP/film.js" . && cp -r "$EP/vo" .
sed -i 's#<script src="lib.js"></script>#<script src="lib.js"></script>\n<script src="lib2.js"></script>#' index.html
node song.js > /dev/null
if [ "$MODE" = stills ]; then node engine/render.js stills ${@:-5 30 60 90 120 150}; exit 0; fi
node engine/render.js video && node engine/render.js mux
python3 "$ROOT/s2/ambience.py" "$EP" out/nbm-s2-$NAME.mp4 out/amb.mp4
if [ -n "$TEST" ]; then mkdir -p "$ROOT/s2/out"; cp out/amb.mp4 "$ROOT/s2/out/$NAME.mp4"; echo "wrote s2/out/$NAME.mp4"; exit 0; fi
SEASON=$S python3 "$ROOT/tools/cover.py" "$2" "${TITLE:-}" out/amb.mp4 "$ROOT/../../series/trading/s${S}ep$N.mp4"
