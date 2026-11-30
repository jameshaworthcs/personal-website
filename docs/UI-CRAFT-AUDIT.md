# UI Craft Audit (`j-h.ai`)

> **Status: Resolved (historical record).** The frontend craft pass described in
> this audit was implemented on branch `demolab` (`f567fb9`, `8fa8db7`,
> `d12174f`) with the following chosen forks, followed by a two-model council
> review (GPT-6.2-Sol & Claude Opus 5.5), CV sync (`701015d`), and raster brand
> asset updates:
>
> - **Fork A**: A1 — Architectural warm stone (`#fbfbf9` / `#f4f3f0` /
>   `#161513`, dark `#111211`) with unified deep mineral Prussian blue /
>   sky-cobalt `--accent` (`#245089` / `#89b8e6`).
> - **Fork B**: B1 — Removed the opening 4-column `figures` strip on `/`.
> - **Fork C**: C1 — Sole primary CTA (`Download CV (PDF)`) + grouped
>   typographic links (`>= 44px` mobile tap targets).
> - **Fork D**: D1 — Selected work unified on `divide-y border-y` hairline rows.
> - **Fork E**: E1 — Single-family `Geist` + `tabular-nums` site-wide (`Geist_Mono`
>   dropped).
>
> All P0, P1, and P2 items below — plus council findings (dark-mode `@media print`
> token reset, dual-contrast lightbox Close focus ring, `12.5pt` printed `/cv`
> section headings, `max-w-[56ch]` prose measure, `320×640` fold fit, aligned
> `/work/[slug]` columns, and strengthened Playwright regression tests) — are
> resolved. The original audit is retained below for historical reference.

---

Audit of `app/` and `components/` against
[`.agents/skills/frontend-craft/SKILL.md`](../.agents/skills/frontend-craft/SKILL.md),
prepared ahead of a focused frontend craft pass. No visual or user-facing
changes were made during this audit.

## 1. What Already Works Well (Preserve)

- **Format fit**: `/` and `/cv` open directly into identity, positioning, and
  real work with zero bloated `100vh` marketing banner.
- **Performance & architecture**: Static Next.js 16 export, Server Components
  everywhere except 6 minimal client leaves, self-hosted `Geist` via
  `next/font`, real photography (`assets/photo.jpg`) and 3840 px site captures
  with LQIP placeholders.
- **No capsule pills**: `components/tags.tsx` already avoids decorative rounded
  chip boxes.
- **Accessibility & progressive enhancement**: Skip link, axe WCAG 2.0/2.1/2.2
  AA tests in light and dark themes, 320 px overflow check, native `<details>`
  mobile menu (`components/mobile-menu.tsx`), native `<dialog>` headshot
  lightbox (`components/photo.tsx`), keyboard-first York Wines player with
  `motion-safe:transition-transform` (`components/york-wines-player.tsx`), and
  clean `@media print` styling (`app/globals.css:79-91`).

---

## 2. Aesthetic Forks to Decide Before Editing

Confirm these five visual choices with the user before implementing the pass:

### Fork A: Colour palette (`app/globals.css:25-61`)

Currently uses verbatim stock shadcn/ui `blue` + `slate` tokens, plus three
divergent blues (`--primary`, `--link`, and hardcoded `--color-accent-strong`).

- **Option A1 — Architectural warm stone & deep mineral ink**: Off-white paper
  background (`#fafaf8`), subtle stone surface (`#f3f2ee`), charcoal ink
  (`#141413`), deep dark-mode charcoal (`#111211`), and one unified deep forest
  or cobalt-indigo accent (`>= 4.5:1` AA in both themes).
- **Option A2 — Crisp gallery neutral & single signal accent**: Pure near-white
  (`#fcfcfb`) and neutral graphite greys (zero blue cast in neutrals), rich
  dark neutral (`#0f1012`), paired with one unified deep Prussian blue or
  burgundy accent across links, focus rings, and primary CTAs.
- **Option A3 — Refined cool neutral (minimal visual departure)**: Desaturate
  the stock shadcn slate greys into bespoke cool neutrals and unify `--primary`,
  `--link`, and `--color-accent-strong` into a single deliberate sapphire
  accent.

### Fork B: Opening 4-column `figures` strip (`app/page.tsx:93-112`)

Currently sits immediately under the opening intro as a bordered 2×2 / 4-column
KPI strip (`155,000+`, `591,000`, `170+`, `30%`).

- **Option B1 — Remove the strip**: Let Selected work and Experience carry those
  figures inline in context, bringing Selected work higher above the fold.
- **Option B2 — Quiet inline proof line / compact ruled index**: Replace the
  heavy 4-box grid with an understated typographic summary row (no boxed cells,
  `tabular-nums`, tighter spacing) if keeping scannable headline metrics above
  the fold is important for recruiters.
- **Option B3 — Keep the 4-column ruled strip, polish craft**: Retain the layout
  for recruiter scannability, adding `tabular-nums`, explicit
  `transition-colors`, and aligning the value size to the 3-size scale.

### Fork C: Opening action row (`app/page.tsx:61-88`)

Currently renders 4 peer buttons (`Download CV (PDF)` filled + 3 bordered boxes
for email, LinkedIn, GitHub).

- **Option C1 — One primary CTA + typographic links (recommended)**: Keep
  `Download CV (PDF)` as the sole filled primary button; render
  `james@jhaworth.ai`, `LinkedIn`, and `GitHub` as clean underlined typographic
  links (`underline-offset-4`) beside or neatly beneath it.
- **Option C2 — All-typographic editorial action row**: Drop even the filled
  button on `/` in favour of a crisp typographic link bar (reserving a single
  primary button for `/cv`).

### Fork D: Selected work layout (`app/page.tsx:114-151`)

Currently renders `rounded-xl border p-5` cards, whereas Experience
(`components/experience.tsx:9`) and Education (`components/education.tsx:6`) use
open `divide-y border-y` rows.

- **Option D1 — Unify on hairline rows (recommended)**: Convert Selected work
  items to `divide-y border-y` rows matching Experience and Education so the
  whole page reads as one cohesive typographic document.
- **Option D2 — Subtle surface-tinted list**: Keep distinct visual grouping for
  Selected work using a soft secondary surface fill (`bg-muted/40`) and hairline
  dividers rather than heavy rounded borders.

### Fork E: Typography & `Geist_Mono` usage (`app/layout.tsx:4-13`)

Currently loads both `Geist` and `Geist_Mono`, using `font-mono` heavily for
section headings, dates, back-links, tags, and `<dt>` metadata labels rather
than code.

- **Option E1 — Single-family `Geist` + `tabular-nums` (recommended)**: Use
  `Geist` across the entire site with `tabular-nums` for dates, figures, and
  timestamps; remove `Geist_Mono` from `app/layout.tsx` (also trimming font
  payload under the 450 kB Lighthouse budget).
- **Option E2 — Keep `Geist_Mono` strictly for technical identifiers**: Reserve
  `font-mono` only for genuine technical values (e.g. MCP registry name
  `org.verifiedhandles/verified-handles`, `404` status code, video timestamps)
  while moving headings, dates, back-links, and tags to `Geist` + `tabular-nums`.

---

## 3. Prioritised Findings

### P0 — High-Impact Craft & Hierarchy Fixes

1. **Opening 4-button wall on `/` (and 2–3 button clusters on subpages)**
   - **Where**: `app/page.tsx:17-18`, `app/page.tsx:61-88`; also
     `app/work/[slug]/page.tsx:95-108` and `app/not-found.tsx:34-53`.
   - **Issue**: Four equal-height bordered/filled buttons sit in a row in the
     opening block (`Download CV (PDF)`, `james@jhaworth.ai`, `LinkedIn`,
     `GitHub`). Project pages similarly wrap external links (`Code`, `Docs`,
     `verifiedhandles.org`) in bordered ghost buttons, and `/not-found` renders a
     3-button cluster.
   - **Fix**: Limit each section to at most one primary CTA button; convert
     secondary links to clean underlined typographic links with consistent
     spacing and `transition-colors`.

2. **Inverted `<h2>` vs `<h3>` hierarchy and `ALL CAPS` micro-labels**
   - **Where**: `components/section.tsx:14-19` (`font-mono text-sm font-medium uppercase tracking-wider text-muted-foreground`),
     `app/work/[slug]/page.tsx:87` (`font-mono text-xs uppercase tracking-wider text-muted-foreground`).
   - **Issue**: Home section headings (`Selected work`, `Experience`,
     `Education`, `Skills`, `Contact`) render at 14 px uppercase muted
     monospace, making them visually smaller and fainter than the 18 px bold
     `<h3>` titles beneath them. On `/work/[slug]`, fact labels use 12 px
     (`text-xs`, below the 13 px above-the-fold floor) tracked-out uppercase.
   - **Fix**: Render section `<h2>` headings in sentence case at the scale's
     heading step (e.g. `text-xl font-semibold tracking-tight text-foreground`
     with a crisp subtle rule or generous top margin), and render work fact
     `<dt>` labels in sentence-case `text-sm text-muted-foreground`.

3. **Unconstrained font-size proliferation (6 body steps on `/` alone)**
   - **Where**: `app/page.tsx:54` (`text-xl` 20 px), `app/page.tsx:59,118,175`
     (`text-lg` 18 px), `app/page.tsx:60,130,199` (16 px),
     `app/page.tsx:103` (`text-2xl` 24 px), `app/page.tsx:106` (`text-sm`
     14 px), `components/tags.tsx:12` (`text-[13px]` 13 px),
     `components/site-header.tsx:30,44` (`text-[15px]` 15 px),
     `components/site-header.tsx:23` (`text-xs` 12 px above the fold),
     `app/cv/page.tsx:65,142,152,185,199` (`text-[15px]` 15 px).
   - **Issue**: Excluding `<h1>`, the site uses 7–8 ad-hoc sizes (`12`, `13`,
     `14`, `15`, `16`, `18`, `20`, `24` px), weakening hierarchy and leaving
     `< 13px` text above the fold (`JH` tile and `/work/[slug]` `<dt>`).
   - **Fix**: Lock every page below `<h1>` (and the header wordmark) to a strict
     **3-size body scale**:
     - Heading step: `text-xl` (20 px) or `text-lg` (18 px) for `<h2>` and key
       section callouts
     - Body step: `text-base` (16 px) for all paragraphs, lists, `<h3>` titles
       (differentiated by `font-semibold text-foreground`), and controls
     - Meta step: `text-sm` (14 px) for dates, captions, tags, nav links, and
       footer
     - Raise the `JH` header monogram (if kept) to at least `text-sm` (14 px)
       and give the `James Haworth` wordmark clearer presence over nav links.

4. **Inconsistent body prose sizing (`.lead` vs body splits & route drift)**
   - **Where**:
     - `app/page.tsx:59` (`text-lg leading-relaxed`) vs `app/page.tsx:60`
       (default `16px`, no `leading-relaxed`).
     - `app/page.tsx:175` (`text-lg`) vs `app/page.tsx:199` (default `16px`).
     - `app/york-wines/page.tsx:35,69` (`text-lg`) vs
       `app/york-wines/page.tsx:77` (Transcript paragraphs at `16px`).
     - `app/work/[slug]/page.tsx:77,129,134` (`text-lg`) and
       `app/privacy/page.tsx:21` (`text-lg`) vs `app/page.tsx` and
       `components/experience.tsx:36` (`16px`).
     - `app/cv/page.tsx:65,185,199` (`text-[15px]`) vs
       `app/cv/page.tsx:78-85,138` (`16px`).
   - **Issue**: Consecutive paragraphs on the same page step down in font size,
     and navigating between `/`, `/cv`, `/work/[slug]`, `/york-wines`, and
     `/privacy` shifts the base reading size between 15 px, 16 px, and 18 px.
   - **Fix**: Standardise all body paragraphs and body bullet lists across all
     routes to `text-base leading-relaxed` (16 px), keeping `print:text-[10pt]`
     on `/cv` untouched.

5. **Default shadcn blue/slate tokens & inconsistent accent variables**
   - **Where**: `app/globals.css:25,33-61`, `components/analytics-opt-out.tsx:55`,
     `app/page.tsx:65`, `app/cv/page.tsx:128`, `app/not-found.tsx:37`.
   - **Issue**: `:root` and `.dark` are verbatim shadcn/ui defaults, and primary
     buttons split between `bg-accent-strong text-white` (hardcoded `hsl(224 76% 48%)`)
     and `bg-primary text-primary-foreground` (`components/analytics-opt-out.tsx:55`),
     producing different hues and dark-mode contrast behaviour across pages.
   - **Fix**: Replace with the chosen palette from Fork A and unify primary CTA,
     link, and focus-ring tokens so every interactive accent reads from one
     coherent semantic system (`>= 4.5:1` contrast in both themes).

### P1 — Important Polish & Craft Hygiene

6. **Opening 4-column `figures` KPI strip**
   - **Where**: `app/page.tsx:93-112`.
   - **Issue**: Acts as a 4-column spec/KPI strip under the opening block,
     lacks `tabular-nums` on `figure.value` (`line 103`), and lacks
     `transition-colors` on hover (`line 101`).
   - **Fix**: Resolve per Fork B (remove, simplify to a quiet typographic proof
     row, or refine with `tabular-nums`, `transition-colors`, and 3-size scale
     alignment).

7. **Missing `tabular-nums` on dates and numeric metrics**
   - **Where**:
     - `app/page.tsx:103` (`figures` values)
     - `components/experience.tsx:14,61` (role date ranges)
     - `components/education.tsx:11` (school date ranges)
     - `app/cv/page.tsx:87-97,210-212` (CV role periods & certificate dates)
     - `app/work/[slug]/page.tsx:90,114` (fact dates & case-study figures)
     - `app/york-wines/page.tsx:57,63` (`30%`, `20%`)
     - `components/footer.tsx:8` (`Updated MM/YYYY`)
     - `components/screenshot.tsx:48` (`Full size (W × H)`)
   - **Fix**: Add `tabular-nums` across all numeric dates, metrics, and
     dimensions (currently only `app/york-wines/page.tsx:12` has it).

8. **Missing global `@media (prefers-reduced-motion: reduce)` & uneven transitions**
   - **Where**: `app/globals.css` (no `prefers-reduced-motion` rule);
     `app/page.tsx:101`, `app/cv/page.tsx:128`, `app/work/[slug]/page.tsx:72,102`,
     `app/york-wines/page.tsx:28`, `app/not-found.tsx:37,43,49`,
     `components/site-header.tsx:44`, `components/theme-toggle.tsx:14`,
     `components/mobile-menu.tsx:15,25`, `components/photo.tsx:89`,
     `components/footer.tsx:12,16`, `components/experience.tsx:29`.
   - **Issue**: Some interactive links/buttons animate with `transition-colors`
     while adjacent controls snap abruptly, and there is no global
     `@media (prefers-reduced-motion: reduce)` rule disabling CSS transitions
     for users who request reduced motion.
   - **Fix**: Add `@media (prefers-reduced-motion: reduce)` in `app/globals.css`
     (setting `transition-duration: 0.01ms !important; animation-duration: 0.01ms !important; scroll-behavior: auto !important;`),
     and apply consistent explicit `transition-colors duration-150 ease-out`
     (never `transition-all`) across interactive hover states. Also add a hover
     state to the `CV` link in `components/site-header.tsx:42-47`.

9. **`components/tags.tsx` sizing, font, and visual separation**
   - **Where**: `components/tags.tsx:1-19`, used in `app/page.tsx:146`,
     `components/experience.tsx:51`, `app/work/[slug]/page.tsx:144`.
   - **Issue**: Uses ad-hoc `text-[13px]` and `font-mono` for non-code skills
     (`SEO`, `UX`, `Training`, `Customer service`, `Cyber security`), with only
     `gap-x-3` whitespace separating multi-word phrases so adjacent tags visually
     blur together.
   - **Fix**: Move to `text-sm text-muted-foreground` (fitting the 3-size body
     scale) in `Geist` sans, with clear middot separators (`·`) or comma
     separation (e.g. via `after:content-['·']` with `last:after:content-none`
     and accessible spacing, without introducing bordered pills).

10. **Boxed work cards vs hairline experience/education rows & prose measure**
    - **Where**: `app/page.tsx:117` (`rounded-xl border p-5`),
      `app/work/[slug]/page.tsx:81` (`rounded-xl border`),
      `components/experience.tsx:36`, `app/work/[slug]/page.tsx:129`.
    - **Issue**: Selected work uses boxed cards while Experience and Education
      use `divide-y border-y` rows. Long paragraphs inside `max-w-3xl` (736 px
      inner width) reach ~85–95 characters per line, exceeding `65ch`.
    - **Fix**: Resolve Selected work per Fork D, simplify the `/work/[slug]`
      facts strip (`border-y` instead of `rounded-xl border`), and apply
      `max-w-[65ch]` to narrative paragraphs and bullet lists so long reading
      blocks stay crisp and effortless to scan.

### P2 — Minor Consistency & Detail Polish

11. **Header brand hierarchy & monogram size (`components/site-header.tsx:20-50`)**
    - `James Haworth` is 16 px `font-semibold` beside 15 px nav links, and the
      `JH` square uses `text-xs` (12 px). Give the wordmark clearer prominence
      (e.g. `text-base` or `text-lg font-semibold tracking-tight` against
      `text-sm` nav links) and keep any monogram text `>= 13px` (`text-sm`), or
      let pure typography carry the wordmark cleanly.
12. **Footer external link component (`components/footer.tsx:10-15`)**
    - Uses Next `<Link>` for external `https://github.com/jameshaworthcs/personal-website`;
      switch to `<A>` for consistency with the rest of the codebase and add
      `tabular-nums` to `Updated {monthYear(lastUpdated())}` (`line 8`).
13. **Link underline consistency on `/cv` (`app/cv/page.tsx:54,146,175`)**
    - Uses plain `underline` whereas the rest of the site uses
      `underline underline-offset-4` (keeping `print:no-underline` / `@media print`
      `text-decoration: none` intact).
14. **Duplicate `Project page` link affordance on Selected work (`app/page.tsx:118-145`)**
    - Each card links its `<h3>` title to `/work/<slug>` (`hover:underline`
      only) and repeats `Project page` below. Clarifying the title link hover
      and keeping the link list uncluttered improves scannability.
15. **Verbatim copy guardrails**
    - Do **not** alter `content/cv.ts`, `<CvSection title="...">` headings in
      `app/cv/page.tsx`, numeric date ranges (`07/2026 – Present`), or the
      verbatim York Wines transcript (`app/york-wines/page.tsx:87-108`, which
      contains spoken "seamless experience").

---

## 4. Test & Invariant Contracts to Watch During Refactoring

Several Playwright tests and scripts assert specific DOM or layout contracts;
keep them green without weakening assertions:

- `scripts/check-cv.mjs:240`: Parses `<CvSection title="...">` literally from
  `app/cv/page.tsx` and verifies order/wording against `../resume/resume.tex`.
- `tests/site.spec.ts:119-132`: On `/york-wines`, `Tab -> Enter -> Tab` must
  focus `← Experience`, and the next `Tab` must focus `Play the video`.
- `tests/site.spec.ts:249-265`: On mobile (`390`, `375`, `360` px), the home
  `<h1>` (`James Haworth`) must stay on a single line beside the round avatar
  (`height / lineHeight < 1.5`).
- `tests/site.spec.ts:267-285`: The headshot `view full size` button's first
  child `<span>` must have computed `opacity: 0` at rest and `opacity: 1` on
  hover or keyboard focus.
- `tests/site.spec.ts:25-53`: Every route must pass axe (WCAG 2.0/2.1/2.2 AA +
  best-practice) in **both** light and dark themes and have zero horizontal
  overflow at `320×640`.

---

## 5. Verification Plan for the Craft Pass

### Automated checks

```bash
npm run format:check
npm run lint
npm run typecheck
npm run build
npm run validate:html
npm run test:e2e
npm run check:cv        # when ../resume/resume.tex is available
```

Once `@media (prefers-reduced-motion: reduce)` is added to `app/globals.css`,
add a non-flaky Playwright assertion in `tests/site.spec.ts` verifying that with
`await page.emulateMedia({ reducedMotion: 'reduce' })`, transitioning controls
(such as nav links and the primary CTA) compute `transitionDuration` <= `0.01s`.

### Lighthouse CI (6 pages × 3 runs)

Run Lighthouse against `./out` using `lighthouserc.json` budgets (or `npx @lhci/cli autorun`):

- Performance `>= 0.90`
- Accessibility `= 1.00`
- Best Practices `= 1.00`
- SEO `= 1.00`
- CLS `<= 0.05`
- LCP `<= 2500 ms` (warning threshold)
- Total byte weight `<= 450 kB`

### Visual inspection checklist

Serve the static export (`npm run serve:out` on `http://localhost:4173`) and
capture/inspect screenshots in **both light and dark themes** across:

1. **Desktop (`1440×900`)**: `/` (above the fold + scrolled through Work,
   Experience, Skills, Contact, Footer), `/cv`, `/work/verified-handles`,
   `/york-wines`, `/privacy`, and `/does-not-exist`.
2. **Mobile (`390×844` and `320×640`)**: verify single-line `James Haworth`
   beside the avatar, clean mobile menu disclosure, zero horizontal overflow,
   and legible wrapped date ranges.
3. **Print emulation on `/cv`**: verify `@media print` still renders black text
   on white background, hides header/footer/download bar, and preserves `10pt`
   CV density and page-break hygiene.
