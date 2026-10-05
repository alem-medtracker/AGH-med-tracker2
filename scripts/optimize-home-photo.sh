#!/usr/bin/env bash
# Creates web-optimized, responsive versions of the real Glory Group Home exterior photo.
# Usage: ./scripts/optimize-home-photo.sh path/to/original-photo.jpg
# Requires ImageMagick (`convert`/`identify` or `magick`).
# Tip: blur license plates or other personal details in the original before running this.
set -euo pipefail

src="${1:?Usage: $0 path/to/original-photo.jpg}"
out="$(cd "$(dirname "$0")/.." && pwd)/assets/img/home"
if command -v magick >/dev/null; then im="magick"; id="magick identify"; else im="convert"; id="identify"; fi
mkdir -p "$out"

srcw=$($id -auto-orient -format '%w' "$src" 2>/dev/null || $id -format '%w' "$src")
for w in 640 1024 1600; do
  # Never upscale: sizes larger than the original are capped at the original width.
  tw=$(( w < srcw ? w : srcw ))
  th=$(( tw * 2 / 3 ))
  # 3:2 crop, centered; strips metadata (including GPS) and auto-rotates.
  $im "$src" -auto-orient -strip -resize "${tw}x${th}^" -gravity center -extent "${tw}x${th}" \
    -interlace Plane -sampling-factor 4:2:0 -quality 82 "$out/exterior-$w.jpg"
  $im "$out/exterior-$w.jpg" -quality 80 "$out/exterior-$w.webp"
  echo "Created exterior-$w.jpg / .webp (${tw}x${th})"
done
