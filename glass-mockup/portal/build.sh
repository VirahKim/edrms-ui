#!/bin/sh
# Builds the Learning Portal: the portal page plus the working mockup under app/
set -e
OUT=${1:-/home/claude/portal-dist}
rm -rf "$OUT"; mkdir -p "$OUT/app"
cp portal/index.html "$OUT/index.html"
git ls-files -co --exclude-standard -z index.html css js assets | xargs -0 -I{} cp --parents {} "$OUT/app/"
echo "built $OUT"
