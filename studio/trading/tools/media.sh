#!/bin/bash
# Put one mp4 into the GitHub release "videos" WITHOUT adding it to main's history:
#   bash tools/media.sh ../../series/trading/ep24clip.mp4      -> last line: URL https://github.com/.../ep24clip.mp4
# Pushes the file alone on a temporary branch media/<name>; .github/workflows/media.yml uploads it, verifies it and deletes the branch.
set -e -o pipefail
F=$(realpath "$1"); NAME=$(basename "$F" .mp4); [[ "$NAME" =~ ^[a-z0-9]+$ ]] || { echo "name must be a-z0-9: $NAME"; exit 1; }
cd "$(dirname "$0")/../../.."
R=Siimon7/selfcqree-bot; A=repos/$R/actions
BLOB=$(git hash-object -w "$F"); TREE=$(printf '100644 blob %s\t%s.mp4\n' "$BLOB" "$NAME" | git mktree)
C=$(git commit-tree "$TREE" -m "media: $NAME.mp4 (temporary)")
git push -q -f origin "$C:refs/heads/media/$NAME"
last() { gh api "$A/workflows/media.yml/runs?per_page=1" --jq '.workflow_runs[0].id // 0'; }
OLD=$(last); gh api -X POST $A/workflows/media.yml/dispatches -f ref=main -f "inputs[name]=$NAME"
RUN=$OLD; for i in $(seq 30); do sleep 4; RUN=$(last); [ "$RUN" != "$OLD" ] && break; done
[ "$RUN" != "$OLD" ] || { echo "MEDIA FAILED: the workflow did not start"; exit 1; }
S=; for i in $(seq 70); do S=$(gh api $A/runs/$RUN --jq '.status+" "+(.conclusion//"")'); [[ "$S" = completed* ]] && break; sleep 5; done
[ "$S" = "completed success" ] || { echo "MEDIA FAILED: run $RUN: $S"; exit 1; }
echo "URL https://github.com/$R/releases/download/videos/$NAME.mp4"
