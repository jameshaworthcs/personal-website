---
name: frontend-craft
description: Design and refine UI for j-h.ai (James Haworth's personal website). Covers opening format, 3-size typographic scale, colour tokens, motion, copy discipline, and hard site invariants for static Next.js 16 + Tailwind CSS 4.
license: Apache-2.0
metadata:
  author: James Haworth (adapted from Google Gemini DemoLab)
  upstream: https://github.com/google-gemini/demolab
  upstream_skill: skills/gemini-frontend-design/SKILL.md
  version: '1.0.0'
---

# Frontend Craft (`j-h.ai`)

<!--
  Adapted from google-gemini/demolab (skills/gemini-frontend-design/SKILL.md),
  licensed under the Apache License, Version 2.0 (see ./LICENSE).
  Substantially tailored for j-h.ai's static Next.js 16, Tailwind CSS 4,
  accessibility, Lighthouse, CV-sync, and minimalist personal-site constraints.
-->

Strong personal-site craft relies on **typography, proportion, deliberate colour,
real imagery, and restrained motion** rather than decorative UI chrome. Every
change to `j-h.ai` must preserve the site's speed, accessibility, print
readiness, and CV parity while elevating visual clarity from top to bottom.

## 1. Hard Site Invariants (Never Break)

1. **Static Next.js 16 + Tailwind CSS 4**: `output: 'export'` (`next.config.mjs`)
   and `images: { unoptimized: true }`. No server runtime features, API routes,
   or dynamic image optimisation.
2. **Self-hosted fonts only**: Load fonts exclusively through `next/font`
   (currently single-family `Geist` in `app/layout.tsx`, served from the site
   itself). **Never** add Google Fonts CDN `<link>` tags (`fonts.googleapis.com`
   / `fonts.gstatic.com`) or external font hosts.
3. **Real photography and screenshots only**: Use the real headshot
   (`assets/photo.jpg` via `npm run images`) and real site captures
   (`npm run screenshots` -> `public/img/work/`). **Never** replace real
   photography or project screenshots with generated AI imagery (`generate_image`),
   stock photos, or external image URLs.
4. **Server Components by default**: Keep pages and presentation components as
   React Server Components. Only genuinely interactive leaves may use
   `'use client'` (currently `theme-provider`, `theme-toggle`, `mobile-menu`,
   `photo` lightbox/upgrade, `york-wines-player`, and `analytics-opt-out`).
5. **Immutable URLs & link hygiene**:
   - `/`, `/york-wines`, and `/cv.pdf` are printed on sent CVs and **must never**
     change URL or break.
   - All `<a>` links must go through `<A>` from `@/components/a` (enforced by
     ESLint) so off-site links get `rel="nofollow"` per `lib/links.ts`.
6. **CV parity & print CSS**:
   - `content/cv.ts` and the `<CvSection title="...">` headings in
     `app/cv/page.tsx` must match `../resume/resume.tex` word for word and in
     exact order (`npm run check:cv`).
   - Preserve `@media print` in `app/globals.css` and `print:` utilities in
     `app/cv/page.tsx`, `components/site-header.tsx`, and `components/footer.tsx`.
7. **Quality gates**: Every change must pass `npm run format:check`,
   `npm run lint`, `npm run typecheck`, `npm run build`, `npm run validate:html`,
   `npm run test:e2e` (Playwright axe WCAG 2.0/2.1/2.2 AA in both light and dark
   themes, 320 px overflow check, keyboard paths), and Lighthouse CI budgets in
   `lighthouserc.json` (Performance >= 0.90, Accessibility / Best Practices /
   SEO = 1.00, CLS <= 0.05, total byte weight <= 450 kB).

## 2. Opening Format & Page Architecture

- **Open directly into identity and work**: `j-h.ai` is a minimalist personal
  site and online CV, not a SaaS marketing funnel. Open directly into James's
  identity, concise positioning, and live work/CV content — **never** insert a
  `100vh` marketing hero banner that pushes real content below the fold.
- **No hero KPI/spec footer strip**: Do not pad the bottom of the opening block
  with a 3–4 column stat/KPI divider bar. Let Selected work, Experience, and
  case-study pages carry concrete figures in context (or, if summary metrics are
  explicitly requested, integrate them as quiet, scannable typographic proof
  with `tabular-nums` rather than a heavy gridded billboard).
- **Consistent structural rhythm**: Group content with generous whitespace,
  crisp `1px` hairlines (`border-y` / `divide-y`), or subtle surface tint rather
  than mixing bordered rounded card boxes in one section and hairline rows in
  the next. Never nest bordered cards inside bordered cards.
- **Readable prose measure**: Keep body paragraphs and lists comfortably
  readable (target ~65–75 actual characters per line; with Geist's wide `0`,
  `max-w-[56ch]` achieves this inside `max-w-3xl`), and verify zero horizontal
  overflow down to `320px`.
- **Single-line desktop navigation**: Keep the sticky header on one compact line
  with the site wordmark (`James Haworth`) carrying clearly stronger visual
  presence than the navigation links, and clean surface separation on scroll.

## 3. Colour & Theme Tokens

- **Preserve the architectural stone & mineral ink palette**: `app/globals.css`
  defines cohesive semantic tokens in `:root` and `.dark` mapped cleanly in
  `@theme`:
  - Page background and subtle secondary surface (warm paper/stone in light
    mode, deep mineral charcoal in dark mode)
  - Primary ink and muted text (strictly `>= 4.5:1` WCAG AA contrast in **both**
    light and dark themes, verified by axe)
  - Hairline border token
  - **One deliberate accent** (`--accent`, referenced by `--primary`, `--link`,
    and `--ring` so links, focus rings, and primary CTAs never drift apart; keep
    `public/favicon.svg`, `public/favicon.ico`, `public/apple-touch-icon.png`,
    and `public/og.png` aligned with it)
  - **Dark-mode print reset**: Keep `:root, .dark` light-ink resets and
    `color-scheme: light !important` inside `@media print` so pages printed from
    dark mode stay dark ink on white paper.
- **Avoid generic AI-design clichés and stock defaults**: Do not regress to
  default shadcn/ui blue/slate tokens, and do not reach for warm
  beige/terracotta or dark slate with neon purple glow unless explicitly
  requested.

## 4. Typography Discipline

- **Single-family `Geist` (at most 2 families)**: The site uses self-hosted
  `Geist` (`--font-geist-sans`) across weights without loading a separate
  monospace font. Never add a 3rd font family, and only introduce a monospace
  face if genuine code blocks require it. Code in blog posts uses the system
  monospace stack (`font-mono`), so it downloads nothing.
- **Tabular numerals everywhere numbers align**: `tabular-nums`
  (`font-variant-numeric: tabular-nums`) is enabled on `body` so all dates
  (`07/2026 – Present`), metrics (`155,000+`, `591,000`, `30%`), timestamps
  (`0:02`), image dimensions, and footer dates align cleanly.
- **Strict 3-size body scale**: Lock the body of every page to **at most 3 font
  sizes** (for example: Heading `text-xl` / `20px` or `text-lg` / `18px`, Body
  `text-base` / `16px`, Secondary/Meta `text-sm` / `14px`).
  - Exempt only the page's primary `<h1>` and the navbar brand wordmark.
  - Differentiate `<h3>`, subtitles, labels, and links via **weight, colour, and
    spacing** rather than inventing intermediate `13px`, `15px`, `18px`, `20px`,
    and `24px` steps.
  - **Never place `< 13px` (`0.8125rem`) text above the fold** (watch out for
    `text-xs` / `12px` labels and monogram badges).
- **One consistent body prose & list scale across the whole site**: Render all
  body paragraphs and body bullet/numbered lists at the **same** body size on
  `/`, `/cv`, `/work/[slug]`, `/york-wines`, and `/privacy` (preserving
  `print:text-[10pt]` on `/cv`). Do not split consecutive paragraphs into an
  oversized `.lead` paragraph above smaller body paragraphs, and do not shrink
  body bullet lists below paragraph size.
- **Sentence case & upright hierarchy**:
  - Start every section directly with a clear `<h2>` in **sentence case** with
    real typographic authority (`h2` must visually outweigh `h3`, never sit
    smaller and fainter than its child headings).
  - Avoid tracked-out `ALL CAPS` micro-labels (`uppercase tracking-wider`).
  - Tighten display tracking on `<h1>` (`-0.02em` to `-0.04em`).

## 5. Controls, Chrome & Copy Discipline

- **Max one primary CTA button per section**: Never build rows of 3–4 bordered
  rectangular buttons for email, LinkedIn, GitHub, or project links. Reserve a
  filled button for the single primary action (e.g. `Download CV (PDF)`), and
  render secondary destinations as clean, well-spaced typographic links
  (`underline-offset-4`).
- **Zero decorative pills, badges, eyebrows, or numbering**:
  - No `.eyebrow` / `.kicker` lines above headings.
  - No decorative non-interactive pills, capsules, or bordered tags of any shape
    above headings, over images, or inside cards. Render skill/technology lists
    as quiet inline typography with clear separators (e.g. `·`), not capsule
    badges or unseparated monospace word soups.
  - No decorative `01`/`02` heading prefixes, synthetic `"LIVE"` dots, or
    `"SCROLL"` cues.
- **British English & direct, factual copy**:
  - Use British English throughout (`organisations`, `optimising`, `licence`,
    `programmes`, `colour`).
  - Keep copy concrete, direct, and free of filler (_"seamless"_, _"elevate"_,
    _"reimagined"_, _"passionate"_) or self-referential design commentary.
  - Avoid em-dashes and spaced en-dashes in newly written prose, **except**
    numeric date ranges matching `resume.tex` (`07/2026 – Present`) and verbatim
    user-supplied quotes/transcripts (such as the York Wines spoken transcript
    and `content/cv.ts`).

## 6. Motion & Transitions

- **Explicit properties only**: Name the exact CSS property on every transition
  (`transition-colors`, `transition-opacity`, `transition-transform`). **Never**
  use `transition-all` or `transition: all`.
- **Calibrated timing**: Keep interactive hover/focus transitions crisp
  (`150ms–200ms`, smooth ease-out such as `ease-out` or
  `cubic-bezier(0.22, 1, 0.36, 1)`). Avoid idle looping animations and keep
  scrolling native and immediate.
- **Honour reduced motion**: Preserve the global
  `@media (prefers-reduced-motion: reduce)` rule in `app/globals.css` (and use
  `motion-safe:` for transform motion like the York Wines play button), covered
  by the reduced-motion Playwright test in `tests/site.spec.ts`.

## 7. Pre-Delivery Verification Checklist

Before committing any UI change:

- [ ] **Format & hierarchy**: No marketing hero banner; every `<h2>` uses
      sentence case and visually outweighs `<h3>`; zero eyebrow kickers,
      decorative pills/tags, nested cards, or `< 13px` text above the fold.
- [ ] **Typography**: `<= 2` self-hosted `next/font` families (currently
      `Geist` only); `<= 3` body font sizes below `<h1>`; consistent body size
      across paragraphs and lists on all routes; `tabular-nums` on all dates and
      figures; prose measure `max-w-[56ch]` (~65–75 characters per line).
- [ ] **Controls & colour**: At most one primary CTA button per section; clean
      typographic links for secondary destinations; unified accent token across
      all pages; `>= 4.5:1` contrast in both light and dark themes.
- [ ] **Motion & invariants**: Explicit transitions (zero `transition-all`);
      `@media (prefers-reduced-motion: reduce)` honoured; `<A>` used for links;
      `/york-wines`, `/cv.pdf`, `npm run check:cv`, and `@media print` intact.
- [ ] **Automated checks**: `npm run format:check`, `npm run lint`,
      `npm run typecheck`, `npm run build`, `npm run validate:html`,
      `npm run test:e2e`, and Lighthouse CI budgets all pass.
- [ ] **Visual inspection**: Serve `./out` (`npm run serve:out`) and inspect
      rendered screenshots in both light and dark themes across desktop
      (`1440×900`, above the fold and scrolled) and mobile (`390×844` and
      `320×640`), plus print preview of `/cv`.
