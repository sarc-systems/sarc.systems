# Makefile — sarc.systems
# Short and legible on purpose. Not a task runner.

HUGO ?= hugo

.PHONY: dev build check new-post video image deploy clean colorplan mark library-image-audit library-structural-report library-covers library-map-preview test-clock clock-pattern-events clock-scores-validate clock-compose-test clock-compose

## dev — local server with drafts and future-dated posts
dev:
	$(HUGO) server -D -F --navigateToChanged

## build — production build (minified, correct baseURL). Cleans public/
## first so `make check` validates exactly what CI would ship, never files
## left over from an earlier draft/dev build.
build:
	$(HUGO) --gc --minify --cleanDestinationDir

## test-clock — pure-logic unit tests for the SARC Eternal Clock
## (scripts/test-clock.js). No test runner, no npm dependency.
test-clock:
	node scripts/test-clock.js

## clock-pattern-events — regenerate the PATTERN_EVENTS table embedded in
## assets/js/clock-config.js (scripts/generate-clock-pattern-events.js).
## Committed output; re-run only if PATTERN_WATCH_CELLS or the left/right
## mapping in that script ever changes. Prints the array to paste in by hand.
clock-pattern-events:
	node scripts/generate-clock-pattern-events.js

## clock-scores-validate — validate the full data/clock_scores.json corpus
## (scripts/validate-clock-scores.js). Read-only, no network calls.
clock-scores-validate:
	node scripts/validate-clock-scores.js

## clock-compose-test — unit tests for the /clock/compose/ local save bridge
## (scripts/test-clock-compose-server.js). No test runner, no npm dependency.
clock-compose-test:
	node scripts/test-clock-compose-server.js

## clock-compose — start the /clock/compose/ composition editor: the local
## save bridge (scripts/clock-compose-server.js, loopback-only, port 8471)
## plus `hugo server -D` (drafts on, so the editor's own draft page serves).
## One command instead of coordinating two terminals; `kill 0` in the trap
## takes the save bridge down with the dev server on Ctrl-C.
clock-compose:
	@(trap 'kill 0' EXIT INT TERM; node scripts/clock-compose-server.js & $(HUGO) server -D -F --navigateToChanged; wait)

## check — production build plus validation and link checks
check: build test-clock clock-scores-validate clock-compose-test
	@echo "==> Checking internal links and required outputs"
	@test -f public/index.html        || { echo "FAIL: no index.html"; exit 1; }
	@test -f public/index.xml         || { echo "FAIL: no root RSS mirror"; exit 1; }
	@test -f public/journal/index.xml || { echo "FAIL: no journal RSS feed"; exit 1; }
	@# The feed is Journal entries only, each with a real publication date.
	@! grep -q ' 0001 ' public/journal/index.xml public/index.xml || { echo "FAIL: undated item in RSS feed"; exit 1; }
	@! grep -o '<item><title>[^<]*</title><link>[^<]*' public/index.xml public/journal/index.xml | grep -v '<link>https://sarc.systems/journal/' || { echo "FAIL: non-Journal item in RSS feed"; exit 1; }
	@test -f public/sitemap.xml       || { echo "FAIL: no sitemap"; exit 1; }
	@test -f public/journal/index.html|| { echo "FAIL: no journal index"; exit 1; }
	@test -f public/clock/index.html  || { echo "FAIL: no clock page"; exit 1; }
	@# Flag any relref/ref failures Hugo left in the HTML, plus obvious broken hrefs.
	@! grep -rl "ZgotmplZ\|HAHAHUGO" public >/dev/null 2>&1 || { echo "FAIL: template error markers in output"; exit 1; }
	@# Video belongs on media.sarc.systems (make video), never in the repo or the Pages build.
	@# Photos with GPS location must never be published (bundle images ship as-is). See `make image`.
	@! find content static assets -type f \( -iname '*.jpg' -o -iname '*.jpeg' -o -iname '*.png' -o -iname '*.webp' -o -iname '*.tif' -o -iname '*.tiff' -o -iname '*.heic' \) -print0 | xargs -0 magick identify -format '%[EXIF:GPSLatitude]|%i\n' 2>/dev/null | grep -v '^|' | grep . || { echo "FAIL: images above carry GPS location — run them through 'make image'"; exit 1; }
	@! find content static assets -type f \( -iname '*.mp4' -o -iname '*.mov' -o -iname '*.m4v' -o -iname '*.webm' \) 2>/dev/null | grep . || { echo "FAIL: video files above must go through 'make video', not the repo"; exit 1; }
	@# The Library root's map preview is generated, committed data — warn (don't fail) when it lags the catalog.
	@python3 scripts/generate-library-map-preview.py --check || echo "WARN: (non-fatal) regenerate with 'make library-map-preview'"
	@# A clock theme with no authored score plays silent — warn (don't fail) when one is due within 14 days.
	@node scripts/clock-scores-upcoming.js 14 || echo "WARN: (non-fatal) author it in /clock/compose/ (make clock-compose)"
	@echo "OK: build and basic checks passed"

## new-post — scaffold a journal entry bundle from the archetype
## usage: make new-post SLUG=my-entry  (year defaults to current)
new-post:
	@test -n "$(SLUG)" || { echo "usage: make new-post SLUG=my-entry [YEAR=2026]"; exit 1; }
	$(HUGO) new "journal/$(or $(YEAR),$(shell date +%Y))/$(SLUG)/index.md"
	@echo "==> edit content/journal/$(or $(YEAR),$(shell date +%Y))/$(SLUG)/index.md"

## video — encode a phone video for the web (H.264, HDR->SDR, ALL metadata
## incl. GPS stripped), upload it to media.sarc.systems (Bunny.net; key from
## macOS Keychain), write a poster into the bundle, print the shortcode.
## The MP4 never enters the repo. Requires: ffmpeg.
## usage: make video SRC=~/Desktop/IMG_1234.MOV POST=content/journal/2026/my-entry [NAME=first-light] [AUDIO=0] [POSTER_AT=2.5]
video:
	@AUDIO="$(AUDIO)" POSTER_AT="$(POSTER_AT)" scripts/publish-video.sh "$(SRC)" "$(POST)" "$(NAME)"

## image — prepare a phone photo for a post bundle: HEIC/any -> sRGB JPEG,
## long side <= 2400 px, ALL metadata (incl. GPS) stripped; prints the figure
## shortcode. Bundle images are committed to the public repo, so never copy a
## photo straight in. Requires: ImageMagick.
## usage: make image SRC=images/IMG_0981.jpeg POST=content/journal/2026/my-entry [NAME=bench-wide]
image:
	@scripts/prepare-image.sh "$(SRC)" "$(POST)" "$(NAME)"

## deploy — validate locally, then push main to publish. GitHub Actions builds
## and deploys to GitHub Pages (.github/workflows/deploy.yml). Deploy from main.
deploy: check
	@test "$$(git rev-parse --abbrev-ref HEAD)" = main || { echo "deploy from main only"; exit 1; }
	git push origin main

## colorplan — regenerate Colorplan palette outputs from the source snapshot
## (data/colorplan.json + assets/css/generated/colorplan.css). Committed output;
## normal builds never run this.
colorplan:
	node scripts/import-colorplan.mjs

## mark — regenerate the four-row mark SVG partial from the Nasalization font
## (layouts/partials/mark.html). Committed output; re-run only when the mark
## letterforms change. Requires: pip install fonttools Pillow.
mark:
	python3 scripts/generate-mark.py

## library-image-audit — offline report on every Library image's credit/source/
## rights metadata (scripts/audit-library-images.py). Read-only, no network
## calls; exits nonzero only on hard errors (the same ones the build itself
## already fails on) — pass --strict to also fail on warnings.
library-image-audit:
	python3 scripts/audit-library-images.py

## library-structural-report — regenerate the Library relationship-graph
## report (scripts/library-structural-report.py -> research/library-audit/
## structural-report.md): counts, connected components, isolated entries,
## data-integrity checks. Read-only, no network calls.
library-structural-report:
	python3 scripts/library-structural-report.py

## library-covers — regenerate each Library Collection's placeholder cover
## image (a solid square in its own Colorplan identity color — see
## scripts/generate-library-collection-covers.py) so it always has a primary
## image for the root's Images view. Committed output; re-run only when a
## Collection's color changes or a new Collection is registered. Requires:
## pip install Pillow PyYAML.
library-covers:
	python3 scripts/generate-library-collection-covers.py

## library-map-preview — regenerate the Library root's miniature References
## relationship map (scripts/generate-library-map-preview.py ->
## data/library/map_preview/references.json) from the freshly built
## index.json: explicit creators/related edges only, deterministic layout.
## Committed output; `make check` warns when it is out of date.
library-map-preview: build
	python3 scripts/generate-library-map-preview.py --collection references

## clean — remove build artifacts
clean:
	rm -rf public resources/_gen
