#!/usr/bin/env bash
# Creates web-optimized, responsive versions of the real Glory Group Home exterior photo.
# Usage: ./scripts/optimize-home-photo.sh path/to/original-photo.jpg
# Requires ImageMagick (`convert` or `magick`).
set -euo pipefail

src="${1:?Usage: $0 path/to/original-photo.jpg}"
out="$(cd "$(dirname "$0")/.." && pwd)/assets/img/home"
im="$(command -v magick || command -v convert)"
mkdir -p "$out"

for w in 640 1024 1600 2400; do
  # 3:2 crop, centered; strips metadata (including GPS) and auto-rotates.
  "$im" "$src" -auto-orient -strip -resize "${w}x$((w * 2 / 3))^" -gravity center -extent "${w}x$((w * 2 / 3))" \
    -interlace Plane -sampling-factor 4:2:0 -quality 82 "$out/exterior-$w.jpg"
  "$im" "$out/exterior-$w.jpg" -quality 78 "$out/exterior-$w.webp"
  echo "Created exterior-$w.jpg / .webp"
done
