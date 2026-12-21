#!/usr/bin/env bash
# publish-video.sh — encode a phone video for the web, upload it to the SARC
# media CDN (Bunny.net, https://media.sarc.systems), write a poster frame into
# the journal post's bundle, and print the `video` shortcode to paste.
#
# Run via the Makefile:
#   make video SRC=~/Desktop/IMG_1234.MOV POST=content/journal/2026/my-entry [NAME=first-light] [AUDIO=0] [POSTER_AT=2.5]
#
# Video files NEVER enter the git repo (history is permanent and Pages has a
# 1 GB cap). Only the poster JPEG lands in the bundle. See CLAUDE.md § Video.
#
# What it does, in order:
#   1. Encode: H.264 High / AAC, long side <= 1920 px, 2 s keyframes,
#      +faststart. HDR sources (HLG/PQ — the iPhone default) are first
#      tone-mapped to SDR BT.709 by Apple's own AVFoundation export (macOS
#      `avconvert`, Preset1920x1080): judged a better match to how the clip
#      looks in Photos than ffmpeg's zscale/tonemap. That intermediate is
#      high-bitrate (~10 Mbps), so the second encode costs little.
#   2. Strip ALL metadata (GPS location, device, creation time) — only the
#      first video and one decodable audio stream are kept; Apple's timed
#      metadata tracks are dropped. Fails if Apple metadata survives.
#   3. Name it <name>.<id>.mp4, where <id> hashes the SOURCE file plus the
#      encode settings (x264 output is not bit-for-bit repeatable, so hashing
#      the output would re-upload duplicates). Re-running on the same clip is a
#      no-op; a different clip or changed settings gets a new URL — the CDN
#      caches for 30 days, so a URL must never change content.
#   4. Upload to the storage zone (key from macOS Keychain, never printed or
#      put on a command line), verify via the public URL.
#   5. Poster frame -> <bundle>/<name>-poster.jpg; print the shortcode.
#
# Requires (macOS): ffmpeg + ffprobe, avconvert, curl, shasum, security.

set -euo pipefail

SRC=${1:-}
POST=${2:-}
NAME=${3:-}
AUDIO=${AUDIO:-1}
POSTER_AT=${POSTER_AT:-1}

STORAGE_HOST="la.storage.bunnycdn.com"
STORAGE_ZONE="sarc-media"
MEDIA_URL="https://media.sarc.systems"
KEYCHAIN_SERVICE="bunny-sarc-media"
KEYCHAIN_ACCOUNT="sarc"
MAX_MB=200   # refuse anything larger after encoding: something is wrong

die() { echo "publish-video: $*" >&2; exit 1; }

[ -n "$SRC" ] && [ -n "$POST" ] || die "usage: make video SRC=<file> POST=content/journal/<year>/<slug> [NAME=<name>] [AUDIO=0] [POSTER_AT=<seconds>]"
[ -f "$SRC" ] || die "source not found: $SRC"
POST=${POST%/}
[ -f "$POST/index.md" ] || die "not a journal page bundle (no index.md): $POST"
case "$POST" in
  content/journal/*) ;;
  *) die "POST must be a bundle under content/journal/ (got $POST)" ;;
esac
for t in ffmpeg ffprobe avconvert curl shasum security; do
  command -v "$t" >/dev/null || die "missing tool: $t"
done

# Name: given, or derived from the source filename. Lowercase, hyphenated.
[ -n "$NAME" ] || NAME=$(basename "$SRC"); NAME=${NAME%.*}
NAME=$(printf '%s' "$NAME" | tr '[:upper:]' '[:lower:]' | sed -E 's/[^a-z0-9]+/-/g; s/^-+//; s/-+$//')
[ -n "$NAME" ] || die "could not derive a name; pass NAME=…"

# Remote path mirrors the bundle: content/journal/2026/slug -> journal/2026/slug/
REMOTE_DIR=${POST#content/}

KEY=$(security find-generic-password -s "$KEYCHAIN_SERVICE" -a "$KEYCHAIN_ACCOUNT" -w 2>/dev/null) \
  || die "no Bunny storage key in Keychain (service $KEYCHAIN_SERVICE). Store it with:
  security add-generic-password -U -s $KEYCHAIN_SERVICE -a $KEYCHAIN_ACCOUNT -w \"\$(pbpaste)\""
[ -n "$KEY" ] || die "Keychain entry $KEYCHAIN_SERVICE is empty"

# Is FILE in the storage zone? Asks storage, not the CDN (whose 30-day cache
# could still answer for a file deleted from storage).
remote_has() {
  curl -sS --fail -H @<(printf 'AccessKey: %s\n' "$KEY") \
    "https://$STORAGE_HOST/$STORAGE_ZONE/$REMOTE_DIR/" 2>/dev/null \
    | grep -q "\"ObjectName\":\"$1\""
}

WORK=$(mktemp -d "${TMPDIR:-/tmp}/sarc-video.XXXXXX")
trap 'rm -rf "$WORK"' EXIT

# --- 1. Probe the source; settings ------------------------------------------
TRC=$(ffprobe -v error -select_streams v:0 -show_entries stream=color_transfer -of default=nw=1:nk=1 "$SRC" | head -1)
HDR=0
case "$TRC" in arib-std-b67|smpte2084) HDR=1 ;; esac
AV_PRESET="Preset1920x1080"

# Long side <= 1920, keep aspect, even dimensions. Rotation (portrait phone
# video) is applied by avconvert / ffmpeg's autorotate before this.
VF="scale=w='min(1920,iw)':h='min(1920,ih)':force_original_aspect_ratio=decrease:force_divisible_by=2:flags=lanczos,format=yuv420p"
ENC_ARGS=(-c:v libx264 -preset slow -crf 23 -maxrate 6M -bufsize 12M
  -profile:v high -pix_fmt yuv420p
  -color_primaries bt709 -color_trc bt709 -colorspace bt709
  -force_key_frames "expr:gte(t,n_forced*2)")

# --- 2. Name from source + settings; skip if already published ---------------
echo "==> Hashing source"
ID=$( { shasum -a 256 "$SRC" | cut -d' ' -f1
        printf '%s\n' "hdr=$HDR via avconvert $AV_PRESET" "audio=$AUDIO" "$VF" "${ENC_ARGS[*]}"; } \
      | shasum -a 256 | cut -c1-10)
FILE="$NAME.$ID.mp4"
REMOTE="$REMOTE_DIR/$FILE"
PUBLIC="$MEDIA_URL/$REMOTE"
POSTER="$NAME-poster.jpg"

if [ -f "$POST/$POSTER" ] && remote_has "$FILE"; then
  echo "==> Already published: $PUBLIC"
  echo
  echo "{{< video src=\"$REMOTE\" poster=\"$POSTER\" title=\"…\" caption=\"…\" >}}"
  exit 0
fi

# --- 3. HDR -> SDR with Apple's tone-mapping ---------------------------------
IN="$SRC"
if [ "$HDR" = 1 ]; then
  echo "==> HDR source ($TRC) — tone-mapping to SDR with avconvert ($AV_PRESET)"
  # avconvert prints "completed with error:0." even on success: show its
  # output only when it fails.
  if ! AVLOG=$(avconvert --source "$SRC" --preset "$AV_PRESET" --output "$WORK/sdr.mov" --replace 2>&1); then
    echo "$AVLOG" >&2
    die "avconvert failed on $SRC"
  fi
  IN="$WORK/sdr.mov"
fi

# First audio stream ffmpeg can actually decode (iPhones also carry a
# spatial-audio track that ffmpeg cannot).
AMAP=(-an)
if [ "$AUDIO" != 0 ]; then
  AIDX=$(ffprobe -v error -select_streams a -show_entries stream=index,codec_name -of csv=p=0 "$IN" \
    | awk -F, '$2 ~ /^(aac|alac|mp3|opus|flac|pcm_)/ {print $1; exit}')
  if [ -n "$AIDX" ]; then
    AMAP=(-map "0:$AIDX" -c:a aac -b:a 160k -ac 2)
  else
    echo "publish-video: no decodable audio stream; encoding without audio" >&2
  fi
fi

# --- 4. Encode, stripping all metadata ----------------------------------------
OUT="$WORK/out.mp4"
echo "==> Encoding $(basename "$SRC")"
ffmpeg -hide_banner -loglevel error -stats -y -i "$IN" \
  -map 0:v:0 "${AMAP[@]}" \
  -map_metadata -1 -map_metadata:s -1 -map_chapters -1 \
  -vf "$VF" "${ENC_ARGS[@]}" \
  -movflags +faststart -fflags +bitexact -flags:v +bitexact -flags:a +bitexact \
  "$OUT"

# Hard privacy check: nothing Apple-/location-flavoured may survive.
if grep -aqiE 'ISO6709|com\.apple\.|location' "$OUT"; then
  die "metadata check failed: location/Apple metadata still present in output — not uploading"
fi

BYTES=$(stat -f %z "$OUT")
[ "$BYTES" -le $((MAX_MB * 1024 * 1024)) ] || die "encoded file is $((BYTES / 1048576)) MB (> ${MAX_MB} MB) — trim the clip first"

W=$(ffprobe -v error -select_streams v:0 -show_entries stream=width  -of default=nw=1:nk=1 "$OUT")
H=$(ffprobe -v error -select_streams v:0 -show_entries stream=height -of default=nw=1:nk=1 "$OUT")
DUR=$(ffprobe -v error -show_entries format=duration -of default=nw=1:nk=1 "$OUT")

# --- 5. Upload (Checksum header: Bunny rejects a corrupted transfer) ----------
SHA=$(shasum -a 256 "$OUT" | cut -d' ' -f1)
if remote_has "$FILE"; then
  echo "==> Video already on the CDN (regenerating poster only): $PUBLIC"
else
  echo "==> Uploading $((BYTES / 1048576)) MB to $STORAGE_ZONE/$REMOTE"
  # Key passed via a header file descriptor, never on the command line.
  curl -sS --fail-with-body -o /dev/null -X PUT \
    -H @<(printf 'AccessKey: %s\n' "$KEY") \
    -H "Checksum: $(printf '%s' "$SHA" | tr '[:lower:]' '[:upper:]')" \
    -H "Content-Type: application/octet-stream" \
    --data-binary @"$OUT" \
    "https://$STORAGE_HOST/$STORAGE_ZONE/$REMOTE" \
    || die "upload failed"
  GOT=$(curl -sI "$PUBLIC" | awk -F': ' 'tolower($1)=="content-length"{gsub("\r","",$2); print $2}')
  [ "${GOT:-}" = "$BYTES" ] || die "uploaded, but $PUBLIC does not serve the expected file (got length '${GOT:-none}')"
fi

# --- 6. Poster frame into the bundle -----------------------------------------
AT=$(awk -v d="$DUR" -v p="$POSTER_AT" 'BEGIN { print (p < d) ? p : 0 }')
ffmpeg -hide_banner -loglevel error -y -ss "$AT" -i "$OUT" -frames:v 1 -q:v 3 \
  -map_metadata -1 "$POST/$POSTER"

printf '\n==> Done: %sx%s, %.1fs, %s MB\n' "$W" "$H" "$DUR" "$(awk -v b="$BYTES" 'BEGIN{printf "%.1f", b/1048576}')"
echo "    video:  $PUBLIC"
echo "    poster: $POST/$POSTER"
echo
echo "Paste into $POST/index.md:"
echo
echo "{{< video src=\"$REMOTE\" poster=\"$POSTER\" title=\"…\" caption=\"…\" >}}"
