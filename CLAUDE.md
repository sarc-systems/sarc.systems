# CLAUDE.md — sarc.systems

Project-level instructions for Claude Code. Read this before changing anything.

## What this is

The website of the **Studio for Advanced Research in Cybernetics (SARC)**.
Production domain: `https://sarc.systems`. Deployed as static files to GitHub
Pages (custom domain); see Deployment below.

Phase one is a **Journal** documenting current SARC work — especially the
SARC-100 system and associated YouTube videos. The site is architected as one
institutional site with eventual departments (Journal, Systems, Studio, Label,
Library) but only the Journal, Library, Home, and About are public now. **Systems** is
the department for hardware and software development; the **SARC-100 lives under
Systems** (as a system/project within it), not as its own top-level department.

Two kinds of content, kept conceptually distinct:

1. **Journal entries** — dated, historical records. Never retroactively
   rewritten (typo fixes and revision notes are fine).
2. **Reference pages** (future: module pages, releases, essays) — living
   documents describing current state, which link back to journal entries via
   shared taxonomy.

**External references:**

- GitHub org: <https://github.com/sarc-systems>
- SARC-100 source/development: <https://github.com/sarc-systems/SARC-100>

This website repo is separate from the SARC-100 hardware/software repo above.

## Technology

**Use:** Hugo Extended · Markdown · Git/GitHub · plain HTML templates · plain
CSS · minimal JS. The theme is custom and lives in this repo.

**Never introduce:** React, Vue, Tailwind, Bootstrap, any JS site framework,
a database, a CMS, a large third-party Hugo theme, client-side rendering, or
npm dependencies that a short Hugo template or CSS rule could replace.

Git + Markdown **are** the CMS.

## Commands

Targets live in the `Makefile` (`make dev`, `make check`; `make deploy`
runs `check` then pushes `main`, which publishes).

Keep the Makefile short and legible. Do not build an elaborate task runner.
The build must fail loudly on major content or template errors.

## File structure

Generated — never hand-edit (regenerate via the Makefile instead):
`layouts/partials/mark.html`, `layouts/partials/wordmark.html` (`make mark`),
`data/colorplan.json`, `assets/css/generated/colorplan.css`
(`make colorplan`). The original four-row mark raster in `assets/img/` is
never modified.

Journal posts are **leaf page bundles**: every substantive post carries its own
images, audio, diagrams, and PDFs. Future department `_index.md` files may
exist as drafts but are not linked or published until those sections launch.
Do not publish empty sections to make the site look larger.

## Front-matter schema (journal)

```yaml
---
title: "Sonifying the Computation of Pi"
date: 2026-07-23T11:00:00-06:00
summary: "One-sentence summary shown on the index and in meta descriptions."
entry_type: "worklog"        # worklog | video | essay | announcement | field-note
topics: [computation, control-voltage, bela]
projects: [sarc-100]
series: [computational-instruments]   # optional
youtube: ""                  # optional video URL
image: ""                    # optional featured image (bundle-relative)
lastmod:                     # optional, when meaningfully updated
revision_note: ""            # optional, human-readable note about updates
draft: true
---
```

Taxonomies: **topics**, **projects**, **series** (plus `entry_type` as a
filterable field). Do not add taxonomies without a clear, current use.

## Journal presentation

The public term is **"Journal," never "Blog."** One chronological stream; entry
types are metadata, not separate blogs. Index entries show date, entry type,
project, title, summary — in the flavor of:

```
23 JUL 2026
WORKLOG · SARC-100
Sonifying the Computation of Pi
A clocked computational process whose intermediate state becomes control voltage.
```

No card grids, no stock-image thumbnails, no commercial editorial layout. An
entry with a lead image (`image`, plus `image_alt`) shows it full-width at the
top of the entry (square/portrait leads capped to the viewport) and as one
small square thumbnail at the right of its index row — its own image, never a
stock or placeholder one; entries without `image` get no thumbnail column.

Single entries support: title, date, updated date, entry type, topics, project,
optional lead image, long-form text, figures with captions, YouTube embed,
native audio, code blocks, tables, footnotes, downloadable documents,
prev/next links, auto-generated related entries (by shared projects/topics),
optional revision note.

## Shortcodes

- `youtube` — **click-to-load / privacy-conscious**: render a static thumbnail
  or facade; load the iframe (youtube-nocookie) only on user interaction. Do
  not ship YouTube's scripts on page load.
- `figure` — image + caption, `<figure>/<figcaption>`, responsive `srcset`
  via Hugo image processing, width/height attributes, lazy loading. Figures
  may extend wider than the text column when appropriate.
- `audio` — native `<audio controls>`, no JS player library, `preload="none"`.
- `video` — self-hosted video: native `<video controls preload="none"
  playsinline>`, no JS, poster from the bundle (which also supplies
  width/height), required `title` (accessible name), optional caption and
  `class="wide|full"`. Portrait clips render narrower. Never hand-written —
  `make video` prints the line to paste. See Video below.

## Photos

Bundle images are committed to the public repo and published as-is beside
Hugo's resized copies, so a phone photo is never copied straight into a
bundle. `make image SRC=<file> POST=<bundle> [NAME=…]`
(`scripts/prepare-image.sh`, ImageMagick): any format incl. HEIC → JPEG,
orientation baked in, converted from its embedded profile (often Display P3)
to sRGB (Hugo's resizes drop ICC profiles), long side ≤ 2400 px, **all**
metadata stripped; prints the `figure` shortcode. `/images/` is the gitignored
inbox for exports. `make check` fails if any image under `content/`,
`static/` or `assets/` carries GPS EXIF.

## Video

Self-hosted journal video lives on **Bunny.net**, served from
`https://media.sarc.systems` (`params.mediaURL` in `hugo.toml`; storage zone
`sarc-media`, storage API host `la.storage.bunnycdn.com`; CNAME in Fastmail
DNS → `sarc-media.b-cdn.net`). **Video files never enter the repo** — git
history is permanent and Pages caps at 1 GB. `.gitignore` excludes video
extensions and `make check` fails if one appears under `content/`, `static/`
or `assets/`.

`make video SRC=<file> POST=content/journal/<year>/<slug> [NAME=…] [AUDIO=0]
[POSTER_AT=<s>]` (`scripts/publish-video.sh`): encodes H.264/AAC MP4, long
side ≤ 1920, `+faststart`; HDR (iPhone HLG/PQ) is tone-mapped to SDR by
Apple's own export (`avconvert`, Preset1920x1080 — chosen over ffmpeg's
tonemap because it matches how the clip looks in Photos); strips
**all** metadata (GPS location, device, creation time) and refuses to upload
if Apple/location metadata survives; uploads to `<post path>/<name>.<id>.mp4`;
writes `<name>-poster.jpg` into the bundle; prints the shortcode. `<id>`
hashes the source file plus the encode settings, so re-runs are no-ops and a
URL never changes content (the CDN caches for 30 days). Source clips: export
from Photos with File → Export → Export Unmodified Original.

The upload key is the storage zone's read-write password in the macOS
Keychain (service `bunny-sarc-media`, account `sarc`) — never in the repo,
never printed, never on a command line. Store or rotate it with
`security add-generic-password -U -s bunny-sarc-media -a sarc -w "$(pbpaste)"`.

## Navigation

Header (and footer) wordmark is **SARC** set in Nasalization — *not* the
four-row mark. It is baked to SVG outline paths (`layouts/partials/wordmark.html`,
generated by `scripts/generate-mark.py` / `make mark`, `fill: currentColor`), the
same build-time-only use of the font as the mark. The font is never embedded or
shipped as a webfont: the free Typodermic licence permits creating a logo but
lists "web page (embedded)" as *not allowed*, so shipping outlines (a logo) is
the compliant path.

Current desktop nav: `SARC | JOURNAL | LIBRARY | ABOUT | ▶ | ⌥` (YouTube and
GitHub are external links to the SARC channel and GitHub org, rendered as
small inline monochrome icons — `layouts/partials/icon.html`, outline glyphs
from Feather Icons, MIT licence, `stroke: currentColor` so they always match
the surrounding link's colour/hover state — instead of text, in both the
header nav and footer; each keeps a `.visually-hidden` accessible name
("YouTube"/"GitHub") since the icon alone says nothing to a screen reader.
Which menu items get an icon is config-driven (`[menus.main.params] icon =
"youtube"` in `hugo.toml`), not a template special-case, so it's the same
mechanism for any future icon-bearing link). Future:
`SARC | JOURNAL | SYSTEMS | STUDIO | LABEL | LIBRARY | ABOUT` (plus the
external YouTube/GitHub icons) — the nav is built from the `[menus]` definition
in `hugo.toml`, so adding a department is a config change, not a redesign.

Small screens: simple, accessible menu (works without JS — e.g. details/summary
or a no-JS-fallback pattern). No animated navigation systems.

## Visual direction

Character: technical bulletin × research archive × independent label catalog ×
experimental systems documentation. **Not**: software startup, synth retailer,
cyberpunk game UI, music blog, generic Hugo theme, dashboard.

- Palette: black, warm white, grays. Color enters only through the Colorplan
  system (below), used as restrained coded signals — the base site stays
  primarily monochrome.
- Strong typographic hierarchy, generous negative space, visible structural grid.
- Precise dates and metadata as visual elements.
- Large technical images and diagrams; high-quality long-form reading
  typography (readable measure, never excessively wide).
- Monospace only where semantically meaningful (code, data, metadata) — not as
  a costume.
- Fonts: locally hosted or system stack. No font CDNs.

**Banned:** terminal green, fake CRT, glitch animation, neon gradients,
excessive glow, animated backgrounds, dashboard panels, rounded SaaS cards,
decorative circuit imagery, generic futuristic fonts. The strangeness comes
from material and organization, not sci-fi decoration.

### CSS architecture

Plain CSS in `assets/css/`, piped through Hugo (concatenate + minify). A small
set of files by concern (e.g. `base`, `layout`, `journal`, `mark`, `print`).
Custom properties for the palette and type scale. Class naming: simple,
descriptive, kebab-case (`.journal-index`, `.entry-meta`). No utility-class
frameworks, no CSS-in-JS, no preprocessors.

## Colorplan palette

All color on the site comes from the **G . F Smith Colorplan** paper range.
The initial digital source is the complete 55-color Colorplan table published
by Jukebox Print (<https://www.jukeboxprint.com/print-guide/paper/colorplan>),
which provides official name, Hex, RGB, CMYK, and Pantone reference per color.
These are screen approximations of physical papers — treat them as SARC's
canonical digital palette unless deliberately superseded later. Never manually
approximate or transcribe values, and never scrape product photos or derive
colors from images.

- Source snapshot: `scripts/colorplan-source.json` — the raw 55-color table
  (name, Hex, RGB, CMYK, Pantone) captured from the Jukebox page, committed.
  The Jukebox table is **client-rendered JavaScript** and is not present in a
  plain HTTP fetch, so it is captured once into this snapshot (from the rendered
  DOM); refresh it deliberately when the palette source changes.
- Importer: `scripts/import-colorplan.mjs`, run via `make colorplan`. It reads
  the committed snapshot (pure/offline, no dependencies) and generates
  `data/colorplan.json` (structured Hugo data) and
  `assets/css/generated/colorplan.css` (CSS custom properties). Given the same
  snapshot it always produces byte-identical output.
- The snapshot and generated output are **committed**. Normal Hugo builds and
  deploys never fetch anything — re-run the importer deliberately only when the
  snapshot changes.
- Generated files carry a header stating they are generated and must not be
  edited by hand, and record the source URL and retrieval date.

The importer must: import all 55 colors; preserve published names; generate
stable lowercase hyphenated slugs; validate Hex/RGB agreement; preserve CMYK
and Pantone as metadata; calculate WCAG contrast against black and white and
choose a recommended default foreground; flag colors where neither foreground
suffices for small text; reject duplicate names or slugs; **fail if the
expected table structure changes** rather than guessing; report the count of
imported colors; and produce deterministic output.

Jukebox also publishes suggested duplex pairings — do **not** import them as
design rules. SARC release color pairs are editorial decisions.

CSS naming keeps the official names — `--colorplan-factory-yellow`,
`--colorplan-marrs-green`, `--colorplan-ebony`. Never rename to generic values
like `yellow-1` or `green-3`.

### Color hierarchy

Colorplan operates in two related systems:

**Site sections.** Each institutional section (Journal, Systems, Studio,
Label, Library) may have one assigned Colorplan color, stored centrally (site
config/data), never hardcoded in templates. A section color may drive: active
nav, rules, metadata, links, selection, index markers, Open Graph graphics.
It is a coded signal — pages do not become saturated color fields.

**Label releases.** Each release has two Colorplan colors matching its
physical paper combination, in front matter:

```yaml
palette:
  primary: factory-yellow
  secondary: cobalt
  layout: split-horizontal
```

Initial release palette layouts: `solid`, `split-horizontal`,
`split-vertical`, `frame`, `band`, `reverse`. Release pages may use their pair
far more extensively than Journal pages. **Historical releases keep their
assigned pair permanently.**

### Palette inheritance

Resolve a page's color in this order:

1. Explicit page palette
2. Associated release or project palette
3. Institutional section color
4. Neutral SARC default

Journal posts normally inherit from their primary project/section — no
repeated color declarations. **Entry type never determines color**: worklogs,
videos, essays, announcements, and field-notes are distinguished by labels,
typography, or symbols. A SARC-100 video keeps SARC-100's color identity and
is identified typographically as a video.

### Palette preview page

Maintain a development-only Colorplan reference page (draft/unpublished)
showing every imported color with official name, slug, generated hex,
suggested foreground, and large- and small-text samples; plus all current
section assignments and all release pairs in use. Its purpose is catching
import mistakes and poor contrast without hand-editing the palette.

## Library

A unified catalog of *entries* (people, works, systems, places, concepts, …).
Entries are stored at `content/library/entry/<public-type>/<slug>/`, publish
at one canonical URL `/library/entry/<slug>/`, and declare which Collection(s)
they belong to in `library.collections` (`references`, `manuals`,
`recordings` — the last dev-only until it has a publishable Entry;
`field-kit` is a non-production fixture on the older model). **Collections
are distinguished by purpose, not subject matter** — References (what
informs the work), Manuals (what supports it), Recordings (what it
produces); never add a thematic Collection. "SARC research" means research
SARC actually conducted. Type, subject, and access are **metadata and
filters, never sections**. Full conventions —
schema, ontology, Collection membership, validation, Map view design
rationale — live in `.claude/rules/library.md` (auto-loads when working on
Library files) and `docs/library-v2.md`. Read them before any Library change.

Always-on Library prohibitions:

- Never hotlink, mirror, cache, proxy, or auto-download third-party artwork or
  files; images live in the entry bundle.
- Never invent an image `credit`, `source`, or rights claim; never infer public
  domain from age. A `hosted-file` whose rights aren't publishable must fail
  the build and stay a draft.
- The private iCloud manual archive is off-limits: never scan, index, publish,
  or expose a local path from it.
- No database, CMS, API server, or frontend framework for the Library.

## The SARC four-row mark

The supplied grayscale image (repeated/reflected SARC letterforms on black,
soft luminous edges, visible coupling lines) is an important visual artifact —
**not** the circular SARC logo (that arrives later).

Rules:

- Preserve the original raster in the repo unchanged; never overwrite it.
- Use it prominently on the homepage — masthead / institutional plate scale.
  Substantial space, no aggressive cropping, no color effects.
- Do not propagate its glow into the rest of the interface.
- Do not shrink it into a nav logo. The header uses the SARC text wordmark.

### Live landing mark (SVG reconstruction)

**Implemented** — `layouts/partials/mark.html` (generated by
`scripts/generate-mark.py` / `make mark` from `design/fonts/Nasalization-Rg.otf`),
animated by `assets/js/mark.js`, styled in `assets/css/mark.css`. The mark is a
responsive SVG system: 

- Four rows of four letters. Rows are reflected across the figure's centre in
  pairs (Row 2 is the fold-mirror of Row 1, Row 3 the centre-reflection of Row
  2, Row 4 the centre-reflection of Row 1), so at rest the mark reads as the
  woven SARC reflection.
- All four rows are emitted as their own animatable groups (no passive `<use>`).
  Every one of the sixteen letters is an independently transformable SVG group;
  the rows are not coupled.
- Animation: one letter, chosen at random from any row, turns at a time, on a
  fixed cadence (currently every 2.26s). This cadence is not an independent
  timer — `mark.js` subscribes to the SARC Eternal Clock's own shared
  boundary scheduler (`assets/js/clock-runtime.js` + `clock-init.js`,
  concatenated into a small global bundle loaded on every page before
  `mark.js` — see the header comments in `assets/js/clock-runtime.js`) and mutates
  one letter exactly when a real clock bar boundary fires.
  This keeps the homepage mark permanently phase-locked with the header
  clock and `/clock/`, with the same self-correcting, non-drifting timing,
  rather than two unrelated 2260ms timers that merely share a period.
  Manual click interaction stays immediate and independent of the clock.
- Permitted transform: a 90° rotation in a random direction and restoration to
  canonical (a readable letter turns ±90°, then turns back — never a 180° jump).
  (Reflections and position swaps — removed.)
- A letter returns to readable on its own (no synchronized global reset). No
  jitter, flicker, glitch, arbitrary-angle rotation, or elastic distortion.
- `prefers-reduced-motion`: static canonical state.
- Optional interaction: click a letter → rotate it; click elsewhere on the mark
  → one constrained random mutation; pointer over the mark pauses the autonomous
  sequence.
- No "Enter" screen — institutional name and primary nav sit directly beneath
  the mark. This animation is the only prominent moving element on the site.

## Homepage quote

One editorial quotation beneath the homepage mark — homepage content, **not
part of the Library** (never a Library entry, never in `index.json`). Never
invent or paraphrase quotes or citations; leave uncertain ones
`enabled: false`. Details in `.claude/rules/homepage-quote.md` (auto-loads for
`data/homepage_quotes.yaml` and the quote templates/script).

## Accessibility

Semantic HTML; keyboard-accessible navigation with visible focus states;
sufficient contrast; meaningful heading structure; alt text on all content
images; accessible figure captions; reduced-motion behavior; descriptive link
text; accessible mobile nav. **Reading and navigation must work with JS
disabled.**

## Technical requirements

Ship from the start: correct production `baseURL`; RSS (full journal feed);
XML sitemap; `robots.txt`; canonical URLs; Open Graph + social preview meta;
structured page titles; meta descriptions (fall back to `summary`); responsive
images with width/height and lazy loading; print stylesheet; custom 404; draft
preview in dev; clean URLs; a redirect mechanism (Hugo aliases in front matter,
plus server config on the host if ever needed); Hugo's built-in Chroma syntax
highlighting (build-time, no client library); reasonable security headers via
the host's server configuration (e.g. `.htaccess`) where available; no secrets
in the repo — deploy credentials live outside it.

## Performance

Minimal JS, minimal external requests. No autoplay media. No cookie banner
(nothing to consent to — see Analytics below). YouTube via click-to-load
facade. Self-hosted video loads nothing until played (`preload="none"`). Optimized images via Hugo image processing.

## Analytics

**GoatCounter** (`sarc.goatcounter.com`) — one small async script
(`layouts/_default/baseof.html`, right before `</body>`), no cookies. Per
GoatCounter's own docs, IP address and User-Agent are used transiently to
de-duplicate a session and are not written to its database or disk — no
persistent personal identifier is stored. GoatCounter does **not** honor Do
Not Track by default, so the inline snippet in `baseof.html` implements
GoatCounter's documented DNT guard itself (checks `navigator.doNotTrack` and
skips loading `count.js` entirely when it's set) — do not remove that guard
or load the script unconditionally. This is a deliberate, narrow exception to
"minimal external requests": one script, one request per page load, chosen
specifically because it doesn't compromise the site's privacy posture the
way conventional analytics would. Do not add any other analytics, tracking
pixel, or A/B testing script without the same deliberate conversation.

## Deployment

The site is hosted on **GitHub Pages** and deploys automatically: pushing to
`main` triggers `.github/workflows/deploy.yml`, which builds with the pinned
Hugo Extended version (`hugo --gc --minify`) and publishes `public/` to Pages.
`make deploy` runs `make check` locally, then pushes `main`. Deploy from `main`
only; `public/` is gitignored and never edited by hand. Nothing server-side —
the site is fully static.

Hosting facts (discovered when the site first went live):

- **Domain:** registered at Namecheap — domain only, no web hosting.
- **DNS + email:** Fastmail is the authoritative DNS host (nameservers
  `ns1`/`ns2.messagingengine.com`) and runs email for `@sarc.systems`. The apex
  `A` records point at GitHub Pages (`185.199.108–111.153`); **MX, DKIM, and SPF
  stay on Fastmail — never change the mail records when editing DNS.**
- **Site host:** GitHub Pages, repo `sarc-systems/sarc.systems` (public — Pages
  on a free plan requires a public repo; the repo carries no secrets by design).
  The custom domain is pinned by `static/CNAME`; GitHub issues/renews the HTTPS
  certificate (Let's Encrypt) once the domain's DNS verifies.
- Fastmail can also host static sites from file storage, but Pages is used for
  git-push deploys, CI build, and CDN. (Namecheap Advanced DNS is **not**
  authoritative — DNS is edited in Fastmail.)

## Validation

`make check` runs the production build plus available checks (e.g. internal
link checking, HTML validation if tooling is present). A new post must be
publishable via `make new-post` + editing Markdown only — if a post requires a
template edit, the template is wrong.

## Non-goals (do not build)

Store/cart, user accounts, comments, newsletter infrastructure, full-text
search, interactive SARC-100 simulations, release or artist databases, headless
CMS, heavier/conventional analytics beyond the one GoatCounter script (see
Analytics above — no cookie-based tracking, no ad-tech, no session replay),
multiple themes, dark/light toggle, complex animation, placeholder pages for
unlaunched departments.

## Working rules for Claude Code

- Follow this file before changing the project; update it when conventions
  genuinely change.
- Prefer simple, legible code over clever abstraction.
- Do not rewrite major portions of the site to implement a small feature.
- Do not add a dependency where a short Hugo template or CSS rule suffices.
- Preserve existing content and visual assets; never modify or overwrite the
  original SARC mark raster.
- Journal entries are historical records — do not rewrite published entries;
  use `lastmod` and `revision_note` for meaningful updates.
- Keep future-section structure intact (`systems/` — with `systems/sarc-100/`,
  `studio/`, `label/`) but unpublished until those departments are
  real.
