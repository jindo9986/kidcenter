# CHANGELOG

All notable changes to KidCenter. Backfilled 2026-06-23 from git history as four
milestone releases; each entry lists the representative landing commit for that
window. Reverse-chronological.

## [Unreleased]

(empty — track here while in dev but not yet shipped)

---

## [0.13.8] — 2026-12-25 — Every Skills Map axis now comes from data on the page — v0.13.8

The radar's six values were set editorially in v0.2.0 and never revisited. They had
drifted out of step with the page around them. Each axis is now derived, and the
derivation is printed under the chart. See CONTEXT D14.

### Changed
- `skills-radar.json` → the four academic axes are the Grade 1–4 Cambridge mean from `academic.json`, unrounded: **Science 100** (10·10·10·10), **Maths 97.5** (was 95), **English ESL 95**, **Computing 90** (was 88).
- `skills-radar.json` → the axis **"Đọc hiểu / Reading" is retired for "Tiếng Anh ESL / English ESL"**. It sat at 92 with no source: the NGRT on the same page reports PR 50 against UK native-speaker norms, and the Vietnamese marks give 97.5 — neither is 92. The number behind it is an overall ESL mark, so the label now says so.
- `skills-radar.json` → **Art 90 → 97** and **Sports 82 → 90.7**, scored from `achievements.json` by **how high he places, not how many awards he has**: `70 + 30 × mean(placing) × bestLevel` — placing 1st 1.0 · 2nd 0.7 · 3rd 0.5; bestLevel school 0.9 · national 0.95 · international 1.0. Art: two painting contests, both won, mean 1.0. Sports: six results across running, badminton and swimming, mean 0.767.
- `profile/page.tsx` → a bilingual note under the chart states both derivations, and which axes are marks and which are a stated convention.

### Notes
- A first pass summed awards instead — `70 + 4 × Σ(level × placing)` — and put Art at 79.2 behind Sports at 88.4. Summing rewards volume: six sport results outweighed two painting contests even though Art converted **every** entry into a first place. Taking the mean placing measures how high he finishes, which is what the axis asks. Art is now the strongest non-academic axis.
- The Podcast Xanh top-15 is not counted on the Art axis — it is spoken media, not visual art, and it was the only non-first on that axis.
- `achievements.json` records wins, not entries, so a true hit rate is not computable from the repo. Mean placing is the closest available proxy.
- No value is rounded. The chart labels axes, not numbers, so 97.5 and 90.7 cost nothing in legibility and keep the figures checkable against the tables.
- Every value was recomputed from `academic.json` and `achievements.json` by script and matched against the committed JSON before this landed.

---

## [0.13.7] — 2026-12-25 — Six new drawings, and watercolour arrives in the gallery — v0.13.7

Six recent pieces from Tin. Three are watercolours — the first on the site; until now the
gallery was ink pen, pencil and coloured pencil only.

### Added
- `public/media/art-blueberry-cheesecake.jpg`, `art-persimmons-bird.jpg`, `art-leaf-study.jpg` — watercolours, filed under **Tĩnh vật / Still life** (7 items, was 4).
- `public/media/sketch-seagulls-surf.jpg`, `sketch-lighthouse.jpg` — ink pen seascapes under **Phong cảnh / Landscape** (6, was 4).
- `public/media/sketch-alley-perspective.jpg` — an alley built on one-point perspective, under **Kiến trúc & phố / Architecture & street** (6, was 5). The construction lines and vanishing point are still on the sheet.
- `gallery.json` → the six entries, each captioned in both languages with its medium, newest first within its group. The gallery now holds 25 pieces.

### Notes
- No `watercolour` group was added. `Gallery` groups by **subject**, not medium (see the component docstring), and the medium already rides in the caption the way "bút kim" and "chì" do. A medium group would have cut across the existing axis.
- All six were photographed at 5712×4284 and resized to the 1100px long edge, landing at 168–340 KB — inside the 224–334 KB the existing artwork occupies. `sips` normalised the camera rotation on the way through: the lighthouse sheet was shot sideways and comes out upright. Each output was re-opened and checked.

**Commit**: _pending_

---

## [0.13.6] — 2026-12-25 — Two new awards: TIMO national bronze and a Grade 5 badminton silver — v0.13.6

Hữu won two more awards this school year. Adding the second badminton silver forced the
first one to say which year it was — a name that was unambiguous while it stood alone.

### Added
- `achievements.json` → **Bronze Medal — TIMO International Math Olympiad (National round), 2026** under `national`. TIMO (Thailand International Mathematical Olympiad) is new to the record; it sorts in with the PIMSO/CISO bronzes, so the National card now shows 11.
- `achievements.json` → **2nd Place — Vinschool The Harmony Badminton Tournament, Boys' Singles Grade 5 (2026-2027)** under `local`. His second badminton silver at the same school, one year after the Grade 4 one — a separate result, not a correction of it.
- `public/media/sport-badminton-g5-podium.jpg` + `sport-badminton-g5-medal.jpg` — the Grade 5 podium and the medal presentation, resized to the 1100px-long-edge house size. Both lead the `#sport` photo wall as the most recent result.

### Changed
- `achievements.json` → the Grade 4 badminton silver reads "Giải Nhì — Vô địch Cầu lông Vinschool The Harmony (đơn nam khối 4)". It read "Giải Nhì Cầu lông — đơn nam khối 4", which never said which competition — fine as the only badminton entry, ambiguous beside a second one.
- `public/media/sport-badminton-podium.jpg` → renamed `sport-badminton-g4-podium.jpg`. `sport.json` is its only referrer and moved with it.
- `sport.json` → both badminton captions now carry the grade as well as the school year, so the two podium shots cannot be read as one event.

### Notes
- The two competitions really are named differently: the 2025-2026 banner reads "GIẢI VÔ ĐỊCH CẦU LÔNG", the 2026-2027 one just "GIẢI CẦU LÔNG". Each title follows its own banner rather than being normalised to one wording.
- The Grade 5 podium photo shows the other medallists and two teachers. That matches what the Grade 4 podium photo on the site already shows, so it was published on the same footing — see D11 on what does *not* go in the public repo.

**Commit**: _pending_

---

## [0.13.5] — 2026-12-18 — Grade 4 Computing rounded to the Vietnamese scale — v0.13.5

Vietnamese primary report cards state subject marks as whole numbers on a /10 scale.
Computing was the one mark carrying a decimal.

### Changed
- `academic.json` → Grade 4 Computing (Cambridge) **9.3 → 9**.
- `story.json` → the same mark in the Grade 4 subject list on `/assessment`, kept in step.

### Notes
- The Grade 4 GPA follows from the data and is now **9.8** (was 9.9): 59/6 instead of 59.3/6. Grades 1–3 are unchanged, so the row reads 9.8 · 9.2 · 9.6 · 9.8.
- The score chip stays gold — the rule keys on "is it a 10", and 9 was already below it.

**Commit**: _pending_

---

## [0.13.4] — 2026-12-18 — A GPA row in the four-year record — v0.13.4

The academic table listed every subject mark but made the reader add them up. Each year
now carries its own average, so the trend across Grades 1–4 reads at a glance.

### Added
- `Academic` → a GPA row (VI "Điểm TB" / EN "GPA") directly above the Civility row, emphasised with an indigo tint band, display font and tabular numerals. Renders 9.8 · 9.2 · 9.6 · 9.9 for Grades 1–4.
- `yearGpa()` — the mean of that year's numeric subject scores, to one decimal, trailing `.0` trimmed. Qualitative T/Đ subjects carry no number and are excluded; a year with no numeric mark shows "—".
- `yearRecordSchema.gpa` (optional) — when a report card states an official GPA, that string wins over the computed mean.
- `tests/components/Academic.test.tsx` — 6 tests covering the mean, whole-number trimming, T/Đ exclusion, the stated-GPA override, the empty case, and the rendered row.

### Changed
- The table footnote now says what the GPA is (the mean of that year's subjects), in both languages — the number is derived, so the page says so.

### Notes
- Gold stays reserved for medals and achievement per `DESIGN.md`; the summary row uses brand indigo.
- Pre-existing and untouched: `tests/lib/content.test.ts` fails on a stale fixture (`projects/demo/project.json` vs the committed `meta.json`) and trips two `tsc` errors on `Project.bodyHtml`.

**Commit**: _pending_

---

## [0.13.3] — 2026-10-16 — English marks labelled ESL — v0.13.3

The four-year record showed "Tiếng Anh / English" scoring 10 · 9 · 9 · 10. Read cold
that implies first-language English. It is the Cambridge **ESL** syllabus, and the site
now says so everywhere the mark appears.

### Changed
- `academic.json` → the subject is **"Tiếng Anh ESL (Cambridge)" / "English ESL (Cambridge)"** in all four years. `Academic` strips the `(Cambridge)` suffix for compact row labels, so the table reads "Tiếng Anh ESL" / "English ESL".
- `/profile` → the Academic Record subtitle now spells it out: "môn Tiếng Anh học theo giáo trình ESL (English as a Second Language)" / "English is taught as ESL (English as a Second Language)". The abbreviation is expanded once, where the scores are.
- `story.json` → the Grade 4 subject list and the subject-strength stars on `/assessment` restate the same mark, so both now read "Tiếng Anh (ESL)" / "English (ESL)".
- `profile.json` → the "Solid, well-rounded academics" strength cited "Maths and English included"; now "Maths and English (ESL) included".

### Notes
- This squares the academic table with the `#english` section, which already framed the NGRT honestly ("standardised on native English-speaking pupils in the UK. Tin sits it as an English-as-an-additional-language learner"). The two no longer imply different things about the same child.
- ESL is the syllabus label, not a qualifier on the mark: a 10 in Cambridge ESL is still a 10 in Cambridge ESL. The point is that a reader can now tell *which* English is being scored.

**Commit**: _pending_

---

## [0.13.2] — 2026-10-16 — Name the swimming medal — v0.13.2

### Changed
- The last sport photo was captioned only "Mang huy chương về khoe mẹ" / "Showing the medal to mum" — it names no event. It is the **bronze in the school breaststroke, Grade 2 (2023-2024)**, which is already in `achievements.json` as *Giải Ba — Bơi ếch nam (cấp trường)* for the same year. Caption now says so in both languages, so the photo and the award record point at each other.
- `sport-medal-with-mum.jpg` → **`sport-swim-bronze.jpg`**: the other four assets are named for their event, not their subject.
- Section subtitle → "Chạy, cầu lông và bơi lội" / "Running, badminton and swimming". Swimming was represented in the photos but missing from the summary line.

### Notes
- "Breaststroke" is carried over from the achievement record; the brief said only "bơi lội". If the medal was for a different stroke the caption needs one word changed.
- Order is unchanged — the swim photo stays last, which is also oldest (2023-2024 against Edurun 2026 and badminton 2025-2026).

**Commit**: 7c034c0

---

## [0.13.1] — 2026-10-16 — Fix: one Pages publisher (site outage) — v0.13.1

The 0.13.0 deploy reported success and took the site down. Infrastructure fix, no app
code changed.

### Fixed
- Pages was still `build_type: legacy` with source `main//`, so **every push ran two publishers**: the `Deploy Portfolio to GitHub Pages` workflow *and* a `pages-build-deployment` run that ran Jekyll over the repo root. Both reported success. For three deploys the Actions artifact landed last; on the fourth the Jekyll build finished later (1m19s vs 1m01s) and overwrote it — the apex served a Jekyll page built from `README.md` and `/profile/`, `/assessment/`, `/projects/`, `/quest/`, `/study/` all 404'd. Set to `build_type: workflow` and republished; all seven routes and all five sport images verified 200. See LESSONS §12.

### Notes
- The setting lives in the Settings UI but is reachable from the API: `gh api -X PUT repos/:owner/:repo/pages -f build_type=workflow`. An earlier report in this project claimed only the UI could change it; that was wrong.
- After the fix, `curl` still returned the broken page for ~10 minutes — Fastly serves `cache-control: max-age=600`, so a 404 sweep read like the republish had failed. Verify Pages deploys with a cache-buster and trust `last-modified` over the status code.

**Commit**: 8bc17a9

---

## [0.13.0] — 2026-10-15 — Sport section on the profile — v0.13.0

The achievements list already recorded an Edurun 1st place, a badminton 2nd and two
swimming places, but the profile had no sport photos at all. It has a section now.

### Added
- Portfolio `/profile` → new **"Thể thao" / "Sport"** section (`#sport`), between Creative Work and Journey, with five photos: breaking the tape at **Edurun 2026 "Paving the Way"**, the solo 1st-place podium, the Edurun team podium (bib 666483), the **Vinschool The Harmony Badminton Championship 2025-2026** podium, and the medal brought home to mum. Captions bilingual; the nav item appears only when the data is non-empty, like Artwork/Journey/Comments.
- **`content/sport.json`** + **`getSport()`**, reusing the existing `mediaSchema` — no new schema. The loader tolerates a missing file and returns `[]`.
- **`PhotoWall`** — a masonry of photos at their **natural aspect ratio**, wired to the site-wide lightbox under its own zoom group.

### Notes
- `Gallery` square-crops thumbnails, which is right for artwork but wrong here: the set mixes 3 landscape and 2 portrait shots, and a square crop would cut the finish-line banner and the podium numbers. `PhotoWall` crops nothing.
- The sport photos are their own zoom group, so prev/next stays inside the five rather than spilling into the 19-piece gallery. Verified: 1/5 → ArrowRight → 2/5, with `gallery` still reporting 19.
- Sources were 837–2560 px, 163–332 KB. Resized to a 1100 px long edge and re-encoded without EXIF: **739 KB total**, 106–176 KB each.
- **Three of the five photos include people other than Tin** — four classmates and two adults on the Edurun team podium, five children on the badminton podium, and his mother in the last one. The repo is public and the site is indexed. Published as supplied; dropping or cropping any of them is a one-line change to `sport.json`.

**Commit**: 4062d7e

---

## [0.12.0] — 2026-10-14 — Zoom on every page, one delegated lightbox — v0.12.0

The lightbox shipped in 0.10.0 only worked inside the profile gallery. Every other
photo on the site — the life wall, the dinosaur grids, the award photos, the project
build shots — was a dead image. Now all of them zoom, and there is exactly one
lightbox implementation instead of one per surface.

### Added
- **`Lightbox`** — mounted once in the root layout, driven by event delegation on `document`. Clicking anything carrying `data-zoom` collects every `data-zoom` sharing its `data-zoom-group`, in DOM order, and that becomes the prev/next set.
- **`ZoomButton`** — wraps an image to make it zoomable. Deliberately **not** a client component: it only emits a `<button data-zoom*>`, so pages that show photos stay server components. Bilingual accessible name via `sr-only` + `Localized`; `cursor-zoom-in`; `focus-visible` indigo ring.
- Zoom now works on **`/`** (14 images: life wall, reading photo, dinosaur grid, award photos), **`/assessment`** (17: life wall, dinosaur art, award photos), **`/projects/[slug]`** (10: cover, materials before/after, prototypes) and **`/profile`** (19: the gallery).

### Changed
- `Gallery` dropped its own lightbox and its `"use client"` — it is a **server component again**, rendering `ZoomButton` instead of hand-rolling a dialog, state, scroll-lock and focus restore. The grouped layout and single-flat-list navigation are unchanged.
- Gallery videos gained `controls` (previously muted and unplayable, since the click used to open the lightbox).

### Notes
- Groups are scoped per visual cluster, not per page, so the arrows stay meaningful. Verified on `/assessment`: `life` → 1/10, `dino-art` → 1/4, `award-photos` → 1/3 — clicking a dinosaur sketch does not drop you into a 17-image set.
- Avatars (hero portraits) and project-card covers are deliberately **not** zoomable: the first are decorative crops, the second are links, and hijacking their click would break navigation.
- Verified on `/projects/[slug]`: open → 1/10, ArrowRight → 2/10, clicking the image itself keeps it open, click-away closes and restores `html.style.overflow`.
- A single lightbox means one `<dialog>` in the DOM per page rather than one per gallery, and the `no-print` class keeps it out of the PDF export as before.

**Commit**: 00db569

---

## [0.11.0] — 2026-10-14 — Sketchbook: 12 works, gallery grouped by subject — v0.11.0

Twelve ink and pencil sketches arrive at once, taking the gallery from 7 pieces to 19.
At that size a single flat grid stops reading as a body of work, so the gallery is now
grouped by subject.

### Added
- Portfolio `/profile` → "Năng lực sáng tạo" gains **12 sketches** (7 → 19): a stone bridge over a stream, a cliffside cottage with a boat and dolphins, a window onto the sea (signed *5/8/2026*), a boat at a jetty, a corner café, the *Lợi – Kỳ* locksmith shopfront, a vine-covered window with a cat, an old wooden door with a cactus, door no. 1418 under a frangipani, a bouquet on a chair with a small bird, daisies in a watering can, and three potted plants. Eleven in ink pen (one with grey wash), one in pencil. Captions bilingual and specific to each piece.
- `mediaItemSchema` gains an optional **`group`** (`award` · `landscape` · `architecture` · `stilllife` · `dino`). `Gallery` renders one grid per group under a serif heading with a count pill — the same treatment `Achievements` already uses for its categories. Group order is fixed in the component, not in the data.

### Changed
- The section subtitle now reads "Tranh đoạt giải và sổ ký họa: phong cảnh, kiến trúc, tĩnh vật, khủng long" / "Prize paintings and sketchbook: landscape, architecture, still life, dinosaurs" — the old wording named only three of the five groups.
- Thumbnails now carry `loading="lazy"` + `decoding="async"`, and gallery videos `preload="metadata"`. With 19 images the grid was otherwise fetching ~4.4 MB eagerly on a section that sits well below the fold.
- `Gallery`'s `step`/`close` dropped their `useCallback`s. `ordered` is derived during render, so the manual memoization could not be preserved and the React Compiler refused to optimize the component (`react-hooks/preserve-manual-memoization`); the compiler memoizes the plain functions instead.

### Notes
- The lightbox still walks **one flat list** in display order, so ←/→ crosses group boundaries rather than trapping the viewer inside a group. Verified: 2/19 (last prize painting) → ArrowRight → 3/19 (first landscape).
- Sources were 12 scans of 1636–2312 px, 0.5–2 MB each (~14 MB). Content bounds were auto-detected per sheet, then each was resized to a 1100 px long edge and re-encoded without EXIF: **2.6 MB total**, 75–335 KB each. Two needed real work — `Ky_hoa_4` carried near-black scanner bands (set a few pixels *inside* the edge, so an edge-inward trim missed them; the detector scans the outer 15% instead), and four wasted 30–40% of the sheet on blank margin.
- Group sizes are 2 / 4 / 5 / 4 / 4. On the 3-column grid the three groups of four leave a single tile on a second row; kept as-is rather than padding or reordering the work to suit the grid.
- `group` is optional, so `tests/fixtures/content/gallery.json` still parses and the ungrouped case still renders as the old flat grid.

**Commit**: 8c07381

---

## [0.10.1] — 2026-10-14 — Dream School prize painting — v0.10.1

The painting behind the 0.9.1 award entry, now visible.

### Added
- Portfolio `/profile` → "Năng lực sáng tạo" leads with **`art-dream-school-2026.jpg`**: Tin holding his 1st-prize entry for the *Ngôi trường mơ ước* contest — a Vinschool science lab with a mounted *Tyrannosaurus*, pupils observing it, and Biology/Physics/Chemistry texts. Placed first as the most recent prize piece; the gallery is now 7 items.

### Notes
- Source photo was 2880×2160 with a lift panel, a TV and the living room in frame. Cropped to Tin and the painting, resized to **1000×1222** (274 KB) — the same 1000 px width as `art-tet-2025.jpg`, and higher than the 750 px pieces, so the lightbox has real detail to show. Re-encoded without EXIF (LESSONS §5).
- The file arrived at `public/media/life/DreamSchool.jpg`. `media/life/` feeds the hard-coded photo strip on the home page, not `content/gallery.json`, so the processed image sits at `media/` root under the `art-` naming the gallery uses.
- This is the same piece as the *1st Place — Dream School painting contest (2026-2027)* award added in 0.9.1; the caption says 2026 to match how `art-tet-2025` is labelled, while the award keeps the school year.

**Commit**: 2cbc314

---

## [0.10.0] — 2026-10-14 — Gallery lightbox — v0.10.0

Artwork can finally be seen whole. The grid square-crops thumbnails, so until now a
portrait drawing was only ever visible as its middle third.

### Added
- Portfolio `/profile` → "Năng lực sáng tạo": clicking any piece opens a **lightbox** showing the full uncropped image over an ink scrim, with its bilingual caption, an `n / total` counter, and prev/next navigation that wraps around. Keyboard: **←/→** to move, **Esc** to close. Click-away closes. Focus returns to the thumbnail that opened it.
- `Gallery` is now a client component built on the native `<dialog>` + `showModal()`, which supplies the focus trap, Esc handling and top-layer stacking without a z-index fight or a dependency. First modal pattern in the repo.
- `globals.css` → a restrained 180ms ease-out fade/scale on open for the panel and its `::backdrop`, disabled under `prefers-reduced-motion` (DESIGN.md → Motion, "short").

### Notes
- The lightbox carries `no-print`, so the PDF export is untouched.
- Thumbnails became `<button>`s: keyboard-reachable, with a `focus-visible` indigo ring, a `cursor-zoom-in` affordance and a 3% hover scale. Their accessible names are bilingual via `sr-only` + `Localized`, so a screen reader reads only the active locale.
- Source images are 750 px wide, so "full size" tops out there — on a large screen the lightbox upscales ~1.2×. Raising this means shipping separate high-res variants loaded only on open; not done here.

**Commit**: 6ec6913

---

## [0.9.2] — 2026-10-14 — Still life added to Creative Work — v0.9.2

The first non-dinosaur, non-award drawing in the gallery.

### Added
- Portfolio `/profile` → "Năng lực sáng tạo" gains **`art-still-life-vase-2026.jpg`**: a still life of chrysanthemums in a vase with an apple, ink pen over coloured pencil, signed *ĐinhHữu 5B2*. Caption bilingual; rendered by the existing `Gallery` — no component change.

### Changed
- The section subtitle promised only "Tranh đoạt giải & ký họa khủng long" / "Award-winning art & dinosaur sketches". A still life is neither, so the subtitle now reads "Tranh đoạt giải, tĩnh vật & ký họa khủng long" / "Award-winning art, still life & dinosaur sketches".

### Notes
- Source photo was 1920×2560 / 1.4 MB with the desk, two pens and a sleeve in frame. Cropped to the sheet, resized to **750×1078** (303 KB) to match the four dinosaur sketches at 750×1000, and re-encoded **without EXIF** so the static host cannot mis-rotate it (LESSONS §5). The gallery centre-crops to a square, so the retained paper edges fall outside the thumbnail.

**Commit**: ab9bf59

---

## [0.9.1] — 2026-10-14 — Latest awards + apex domain as canonical — v0.9.1

Three new 2026 awards, plus the domain fix that stops the apex from breaking on every
deploy.

### Added
- Portfolio `/profile` → "Thành tích" gains three awards (21 → 24): **Bronze Medal — HKIMO Math Olympiad (2026)** and **Honourable Mention — HKISO Science Olympiad (2026)** under *Giải Quốc tế*, and **1st Place — Dream School painting contest (2026-2027)** under *Cấp Trường & Thành phố*. All bilingual, rendered by the existing `Achievements` grouping — no new components.

### Fixed
- The "HC Olympic · QG & QT" headline stat counted every national/international entry regardless of medal. An honourable mention carries `medal: "none"`, so it would have read **14** under a label that says *huy chương*. Now filters `medal !== "none"` → a true **13**. See LESSONS §3.
- `apps/portfolio/public/CNAME` said `www.huudaodinh.site` while the Pages custom domain was set to the apex. Because the CNAME inside the deploy artifact wins, every deploy reset the domain to `www` and left the apex 301ing away. The artifact CNAME is now `huudaodinh.site`. See LESSONS §11.

### Changed
- `metadataBase` → `https://huudaodinh.site`, so `og:url` / `og:image` match the canonical host instead of pointing at `www`.

### Notes
- The apex is canonical; `www` 301s to it (GitHub Pages does this automatically from the CNAME). A browser holding the *previous* permanent `apex → www` redirect can still see a loop until its site data is cleared — server-side the chain is clean.

**Commit**: 57b2ab3

---

## [0.9.0] — 2026-07-20 — Speaking & Writing (school rubric) — v0.9.0

Added the Speaking and Writing results marked in the same round as the NGRT, kept
deliberately separate from it.

### Added
- Portfolio `/profile` → the section is now "English proficiency" (`#english`) with two clearly-labelled blocks: the **NGRT** (external standardised test, GL Education) and **Speaking & Writing** marked against Vinschool The Harmony's own First English Language rubric — Speaking **16/20**, Writing **17/20** with *Structure / Organization* a perfect **5/5**. Bars are zero-based, so 16/20 reads as 80%.
- Study dashboard → the same results as their own section, plus the link back to the NGRT gap (comprehension ahead, word-level vocabulary behind).

### Changed
- `reading-benchmark.json` → `english-assessment.json`, restructured as `{ reading, productive }`; `ReadingBenchmark` → `EnglishAssessment`.

### Notes
- Only the totals and the one Structure/Organization sub-score were supplied; the remaining criteria are left empty rather than invented. A school rubric mark is never converted to or compared against the NGRT's SAS/stanine scale.

**Commit**: 797bddc

---

## [0.8.0] — 2026-07-20 — NGRT reading benchmark (honest public + full internal) — v0.8.0

Added the child's external English reading benchmark to both surfaces, reported honestly
rather than cherry-picked.

### Added
- Portfolio `/profile` → "External benchmark: English reading": overall SAS 100 / PR 50 / stanine 5 / reading age 10:05, **both** components (Passage Comprehension stanine 7 above average AND Sentence Completion stanine 2 below average), the comprehension breakdown by question type, an honest takeaway, and the norm context (standardised on UK native speakers; sat as an EAL learner). GL's clinical profile label and intervention recommendations are deliberately **not** published.
- Study dashboard → full NGRT report incl. GL's profile label, GL's recommended next steps, and a "how to read this" note for the parent.
- Study roadmap → new focus area "Vốn từ & nhận diện từ (tiếng Anh)", grounded in the NGRT gap between comprehension and word-level reading.

**Commit**: b7cab6d

---

## [0.7.3] — 2026-07-11 — Cache-bust the rotated parts photo — v0.7.3

### Fixed
- The parts photo was rotated to landscape but kept the same filename, so browsers and the Pages CDN kept serving the cached portrait version — the exact trap recorded in LESSONS §5. Renamed `parts.jpg` → `parts-flatlay.jpg` so the URL changes and every client fetches the landscape image.

**Commit**: e6821dc

---

## [0.7.2] — 2026-07-11 — Materials section: no cropping + new copy — v0.7.2

### Fixed
- The materials photos were `object-cover` inside a 4:3 box, which zoomed in and clipped the corners of the landscape parts photo. Both photos now use `object-contain` inside an equal-height framed box, so nothing is cropped.

### Changed
- The Materials section now leads with its own heading + description: the project began with components made for an entirely different purpose (LEGO wheels, tyres, gears and axles built for vehicle models) that were re-engineered into spinning tops through iterative design. Bilingual; the section eyebrow was dropped as redundant.

**Commit**: 9daf05b

---

## [0.7.1] — 2026-07-11 — Simplify the materials visual — v0.7.1

### Changed
- The "materials → finished" visual is now a single landscape photo of the loose parts next to the photo of the child with all the finished tops on the table (the parts photo was rotated to landscape). Dropped the per-prototype cross-fade cycle; only the arrow keeps its subtle nudge.

### Removed
- The `.morph-stack` cross-fade CSS and the second parts photo (no longer used).

**Commit**: 89d6522

---

## [0.7.0] — 2026-07-11 — Materials → finished visual — v0.7.0

Show the raw LEGO parts turning into the finished spinning tops.

### Added
- `materials` block in `projectSchema` + the two raw-parts photos.
- A "materials → finished" section on the project page: raw parts on one side, the six finished prototypes cross-fading on the other, with an animated arrow between them. CSS-only (no JS), and `prefers-reduced-motion` falls back to a single still image.

**Commit**: a129ea7

---

## [0.6.0] — 2026-07-11 — Project dates + timeline — v0.6.0

Projects now carry real, evidence-based dates so a timeline of the child's project work
can be built over time.

### Added
- `projectSchema` gains `dateStart` / `dateEnd` / `dateLabel` and a `timeline` of dated milestones (+ a provenance note).
- Detail page: a date chip in the hero and a **Timeline** section; the `/projects` card shows the date.
- LEGO project milestones, all evidence-based: prototype photos 2026-06-24, ripcord-launcher photos 06-25, presenting the collection 06-26, write-up PDF 07-10, published 07-11. Dates come from photo EXIF + the write-up's file timestamp; the note records that the child says building started "a few months" earlier, so no start date is invented.

**Commit**: ecef1df

---

## [0.5.0] — 2026-07-11 — Portfolio Projects area + first project — v0.5.0

Added a dedicated Projects area to the portfolio and presented the child's self-authored
LEGO "Tyre Flywheel Spinner" science project (his own words + 6 prototype photos + a
spinning-time data table), bilingual.

### Added
- `/projects` list page + `/projects/[slug]` detail page (static export via generateStaticParams); "Projects" in the top nav.
- First project: `content/projects/lego-tyre-flywheel-spinner/project.json` — structured bilingual content that follows the child's write-up **verbatim** (intro, 6 prototypes, closing narrative, spinning-time table). Prototype photos are the **exact images extracted from the child's PDF, in order**, so each matches its prototype.
- A designed detail page (Editorial Warm, mirrors Intro/Assessment): graph-paper hero, physics concept cards, numbered prototype rows (photo + parts chip + full text), the launcher photo + closing narrative, a spinning-time bar chart, and a brand closing band. The visual style is presentation only — every word is the child's, verbatim.
- `ProjectPreview` card for the grid + `/profile` teaser.

### Changed
- `projectSchema` replaces the old markdown project model; `/profile` projects section links to the detail page via `ProjectPreview`.

### Removed
- `ProjectCard` and the markdown project body (superseded by structured content + the designed detail page).

**Commit**: 7a7f22d, d1139d2, 33bb8cc, 3a9ae8d, 69d22eb

---

## [0.4.0] — 2026-06-23 — Study Dashboard (internal G1–4 academic analytics) — v0.4.0

New `apps/study`: an internal, parent-only dashboard aggregating four years of report
cards into score trends, a capability map, teacher-feedback synthesis, an internal
assessment, and an improvement roadmap. DB-backed behind Google auth so it deploys
safely without exposing school data.

### Added
- `apps/study` scaffold, Editorial Warm styling, dependency-free SVG charts (LineTrend small-multiples + radar).
- Supabase `study_docs` table (migration 0006, JSONB) with parent-only RLS; Google auth gate reusing family's allowlist.
- Local `scripts/seed.mjs` seeding from git-ignored `content/*.json`.
- Combined view then per-unit dots; precise Cambridge Progression scores on the radar + summary table.
- `/study` build wired into the Pages deploy; report-card PDF backup folder (git-ignored).

### Changed
- Trend lines connect G1→G4 continuously (normalised %); radar covers every summarised subject.

### Fixed
- Radar used a [70,100] radial domain that made a near-top score read as mid-range — switched to the true 0–100% domain.

**Commit**: 4b9853b

---

## [0.3.0] — 2026-06-13 — Portfolio: 3-page research-framed IA — v0.3.0

Reworked the portfolio into a focused 3-page site (Intro / Profile / Assessment) with
a consistent research/science framing, bilingual throughout.

### Added
- Independent AI Assessment page (`/assessment`) rebuilt as an evidence-backed story (STEAM Venn, reading/award photos), bilingual.
- Bilingual self-introduction page (`/intro`); field-trip (harvest) photo as the profile avatar.
- Shared top nav across the 3 pages.

### Changed
- Shifted messaging from science-communication to a research direction across Intro, Profile, and Assessment.
- Intro copy de-duplicated; VI hero greeting softened ("Chào" → "Xin chào").

**Commit**: 398645c

---

## [0.2.0] — 2026-06-04 — Portfolio storytelling home + Family Quest app — v0.2.0

Turned the portfolio into a storytelling home and shipped the Family Quest chores/points app.

### Added
- Portfolio storytelling version promoted to the home page (v1 → `/profile`); real-life photo essays; capability star-ratings + Science×Art×Language Venn; bilingual home story.
- `apps/family` (Family Quest): TDD domain logic; Supabase schema + RLS + provisioning trigger; Google auth; parent admin (dashboard, members, activities CMS, approvals, points, rewards); child + kid mode (Today, store, leaderboard, weekly/monthly schedule); email allowlist management; deploy at `/quest`; Editorial Warm styling.

### Changed
- Family members are Google-only (dropped manual member management + PIN).

### Fixed
- Allow redo/resubmit of rejected tasks; stray EXIF orientation on a home photo (strip + cache-bust rename).

**Commit**: c868409

---

## [0.1.0] — 2026-06-03 — Monorepo + Portfolio v1 (capability site) — v0.1.0

First release: the monorepo scaffold and a bilingual, content-driven capability
portfolio deployed to a custom domain.

### Added
- pnpm + Turborepo monorepo with `learning` + `portfolio` apps and shared `@kidcenter/ui`.
- Portfolio: zod-validated content loaders, bilingual `Localized` renderer + language toggle, section UI, academic record across grades 1–4, awards, academic score matrix + skills radar, teacher-comment synthesis, Overall Assessment + Growth Journey.
- Editorial Warm design system (DESIGN.md) applied to code; 44px touch targets; sticky section nav / left ToC.
- Professional PDF profile; real OG/meta + link-preview image; favicon/app icons from the child's photo.
- Static export + GitHub Pages deploy; serve at root for custom domain `www.huudaodinh.site` (CNAME, no basePath).

**Commit**: bb0d610
