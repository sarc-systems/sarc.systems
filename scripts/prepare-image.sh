#!/usr/bin/env bash
# prepare-image.sh — turn a phone photo into a journal-ready JPEG in a post
# bundle, and print the `figure` shortcode to paste.
#
# Run via the Makefile:
#   make image SRC=images/IMG_0981.jpeg POST=content/journal/2026/my-entry [NAME=bench-wide]
#
# Bundle images are committed to the PUBLIC repo and published as-is beside
# Hugo's resized copies, so what lands in the bundle must already be clean:
#   - any format ImageMagick reads, incl. HEIC (Hugo cannot read HEIC)
#   - orientation baked in, then converted from its embedded profile (often
#     Apple Display P3) to sRGB — Hugo's resizes drop ICC profiles, so a
#     wide-gamut file would otherwise render washed out
#   - long side capped at 2400 px (git history is permanent)
#   - ALL metadata stripped: GPS, device, capture time, maker notes
# Fails if any EXIF survives. `make check` separately fails on GPS in content/.
#
# Requires: ImageMagick 7 (`magick`) with HEIC support; macOS sRGB profile.

set -euo pipefail

SRC=${1:-}
POST=${2:-}
NAME=${3:-}
MAX_PX=2400
SMALL_PX=1200   # warn below this: soft at the column width on 2x screens
SRGB="/System/Library/ColorSync/Profiles/sRGB Profile.icc"

die() { echo "prepare-image: $*" >&2; exit 1; }

[ -n "$SRC" ] && [ -n "$POST" ] || die "usage: make image SRC=<file> POST=content/journal/<year>/<slug> [NAME=<name>]"
[ -f "$SRC" ] || die "source not found: $SRC"
POST=${POST%/}
[ -f "$POST/index.md" ] || die "not a page bundle (no index.md): $POST"
command -v magick >/dev/null || die "missing tool: magick (brew install imagemagick)"
[ -f "$SRGB" ] || die "sRGB profile not found: $SRGB"

[ -n "$NAME" ] || NAME=$(basename "$SRC"); NAME=${NAME%.*}
NAME=$(printf '%s' "$NAME" | tr '[:upper:]' '[:lower:]' | sed -E 's/[^a-z0-9]+/-/g; s/^-+//; s/-+$//')
[ -n "$NAME" ] || die "could not derive a name; pass NAME=…"
OUT="$POST/$NAME.jpg"

# Convert from the embedded profile when there is one; untagged input is
# treated as sRGB already (the -profile then just tags it, and -strip drops it).
magick "$SRC[0]" -auto-orient -profile "$SRGB" \
  -resize "${MAX_PX}x${MAX_PX}>" \
  -strip -quality 86 -sampling-factor 4:2:0 -interlace JPEG \
  "$OUT"

if [ -n "$(magick identify -format '%[EXIF:*]' "$OUT" 2>/dev/null)" ]; then
  rm -f "$OUT"
  die "metadata check failed: EXIF survived in $OUT — removed"
fi

W=$(magick identify -format '%w' "$OUT")
H=$(magick identify -format '%h' "$OUT")
KB=$(( $(stat -f %z "$OUT") / 1024 ))
echo "==> $OUT  ${W}x${H}, ${KB} KB, sRGB, no metadata"
LONG=$(( W > H ? W : H ))
[ "$LONG" -ge "$SMALL_PX" ] || echo "    note: only ${LONG} px on the long side — will look soft on high-density screens; re-export at Full Size if you can"
echo
echo "Paste into $POST/index.md:"
echo
echo "{{< figure src=\"$NAME.jpg\" alt=\"…\" caption=\"…\" >}}"
