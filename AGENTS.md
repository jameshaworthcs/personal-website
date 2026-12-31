# AGENTS.md

Guidance for coding agents working in `personal-website` (`j-h.ai`).

## Stack & architecture

- **Static Next.js 16 (App Router)** with `output: 'export'` and
  `images: { unoptimized: true }`, React 19, TypeScript, and **Tailwind CSS 4**
  on Node.js 24.
- **Server Components by default**: keep pages and presentational components as
  Server Components. Only genuinely interactive leaves may use `'use client'`
  (`components/theme-provider.tsx`, `components/theme-toggle.tsx`,
  `components/mobile-menu.tsx`, `components/photo.tsx`,
  `components/york-wines-player.tsx`, `components/analytics-opt-out.tsx`).
- **Self-hosted fonts only**: fonts are loaded via `next/font` in
  `app/layout.tsx` and served from the site itself. Never add Google Fonts CDN
  links or external font hosts.
- **Real assets only**: update the portrait by replacing `assets/photo.jpg` and
  running `npm run images`; update project captures with `npm run screenshots`.
  Never substitute AI-generated imagery or stock photos for real photography or
  screenshots.
- **Skills**: canonical project skills live in `.agents/skills/` (with
  `.claude/skills -> ../.agents/skills`). For any UI, CSS, typography, or layout
  work, read `.agents/skills/frontend-craft/SKILL.md` first.

## Hard invariants

- **Immutable CV URLs**: `/`, `/york-wines`, and `/cv.pdf` are printed on sent
  CVs and must never change URL or break.
- **CV parity**: `content/cv.ts` and the `<CvSection title="...">` headings in
  `app/cv/page.tsx` must match `../resume/resume.tex` word for word and in exact
  order. Run `npm run check:cv` whenever editing CV content or `/cv` headings.
- **Links**: always use `<A>` from `@/components/a` instead of raw `<a>`
  (enforced by ESLint) so off-site links receive `rel="nofollow"` per
  `lib/links.ts`.
- **Print CSS**: preserve `@media print` in `app/globals.css` and `print:`
  classes on `/cv`, header, and footer.
- **British English**: use British spelling in site copy and documentation
  (`organisations`, `optimising`, `licence`, `programmes`, `colour`).
- **Public repository**: never commit secrets or machine-local absolute paths.

## Checks

CI (`.github/workflows/ci.yml`) runs all of the following on every pull request;
run them locally before committing:

```bash
npm run format:check   # Prettier
npm run lint           # ESLint (includes <A> and transition-all hygiene rules)
npm run typecheck      # TypeScript
npm run build          # Static export to ./out
npm run validate:html  # html-validate on ./out
npm run test:e2e       # Playwright: axe (light & dark), 320 px fit, keyboard, links, CV URLs
```

Lighthouse CI additionally enforces the scores and budgets in
`lighthouserc.json` (Performance >= 0.90, Accessibility / Best Practices / SEO =
1.00, CLS <= 0.05, total byte weight <= 450 kB) against seven built pages. Use
`PLAYWRIGHT_CHANNEL=chrome` if running Playwright against a locally installed
Chrome binary.
