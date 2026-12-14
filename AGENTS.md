<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Project conventions (Aptli)

Scaffolded with kavan-setup-nextjs. Follow these rules for every change.

### Structure
```
src/
  app/                 routes only (page.tsx composes sections; metadata via pageMetadata from lib/seo.ts)
    globals.css        ALL design tokens (@theme), base styles and shared classes (.accent, .notch, .hero-line, preloader …)
    api/request-access/ form endpoint (validates; email delivery still TODO)
    privacy-policy/ terms-of-service/ cookie-policy/   legal pages (LegalPage + content/legal.ts)
  assets/images/home/  photos (static imports, placeholder="blur"); licence record in docs/image-licenses.md
  components/
    layout/            site-header, site-footer, footer-tiles, preloader, page-main
    motion/            AutoReveal (data-reveal), ClipReveal, HeroStage, Parallax, SplitReveal, StackCards, Reveal
    providers/         Providers (Motion LazyMotion + Lenis), SmoothScroll (Lenis on the GSAP ticker)
    sections/home/     homepage sections, one per file (hero, partner-marquee, mission, outcomes, how-it-works, faq, request-access)
    sections/shared/   legal-page
    ui/                Button / ArrowLink, Container, Section, SectionIntro / Kicker, Select, Logo
    seo/               JsonLd
  content/             page copy (home.ts, legal.ts), taken from the live site https://aptli.ai
  lib/                 site.ts (business facts, nav, CTA, routes: single source of truth), cn, gsap, motion, seo, schema, lenis-store, request-access
public/brand/          Aptli logo files (client-owned)
public/llms.txt        AI-readable site summary; keep in sync with site.ts launchPages
```

### Styling
- Tailwind v4 CSS-first. Tokens live in `src/app/globals.css` (`@theme`). Never hard-code hex colours or px font sizes in components.
- Colours: `paper` / `paper-2` / `paper-3` / `surface` (grounds), `ink` (headings, dark ground), `ink-2` (body), `muted` / `subtle` / `faint`, `line` / `line-strong`, brand red `brand-500` (#ec5224) with `brand-600` for text and hover. Status colours: `ok`, `approve`, `task`, `block` (+ `-bg`).
- Section grounds: `<Section tone="paper|paper-2|surface|ink">`.
- Type: `text-display`, `text-h1`…`text-h6`, `text-lead`, `text-body`, `text-small`, `text-caption` (fluid `clamp` sizes). Headings use `font-display` (Plus Jakarta Sans); body is Inter. The heading level stays semantic (one h1 per page).
- Highlight a key word in a heading with `<span className="accent">` (red block). Section openers use `SectionIntro` / `Kicker`.
- Layout: `container-site` / `container-wide` / `container-prose`.
- Combine classes with `cn()` (it knows the custom font-size tokens).
- **Breakpoints are desktop-first and fixed**: write the 1920 design unprefixed, then override with `max-bp1800:` … `max-bp375:` (the 16 kavan breakpoints). The default `sm/md/lg/xl` variants are disabled on purpose.

### Animation
- **Entry reveals**: add `data-reveal="up|card|tag|line|pop"` to an element. `AutoReveal` (in the layout) batches them with ScrollTrigger, so a section needs no animation code of its own. Put `data-reveal-off` on a section to keep it static (How it works uses this).
- **GSAP**: import only from `@/lib/gsap`. Always `useGSAP(…, { scope })` + `gsap.matchMedia()` with `mediaConditions.okMotion` / `desktop` from `@/lib/motion`. Animate transform/opacity only.
- **Motion**: `m.*` components only (LazyMotion strict); eases and durations from `@/lib/motion`.
- **Lenis** runs globally through `SmoothScroll` (GSAP ticker). For scrollable panels add `data-lenis-prevent`.
- **Preloader**: CSS only, driven by `--intro`. It plays on the first visit of a session and is skipped for reduced motion and on return visits (sessionStorage `aptli-intro`).
- **Never animate the hero headline or hero image from opacity 0.** It is the LCP. Hero lines rise from a mask; they never fade in.

### Next.js 16 rules
- Server components by default. `"use client"` only on interactive leaves, never on pages or layouts.
- Cache Components is on: don't call `new Date()`, `Math.random()`, `cookies()` and similar in shared server components without `"use cache"` or `<Suspense>`.
- Images: `next/image` always. `fill` needs `sizes`. The LCP image gets `fetchPriority="high"` (`priority` is deprecated). Quality is 75 or 85 (`images.qualities`).
- Metadata per page: `export const metadata = pageMetadata({ title, description, path })`. Add new static routes to `launchPages` in `src/lib/site.ts` (sitemap) and to `public/llms.txt`.
- Read `node_modules/next/dist/docs/` before using an API you are unsure about.

### Quality gates (run before saying work is done)
- `npm run check` (lint + typecheck + prettier) and `npm run build` must pass.
- Responsive: kavan-responsive-skill audit, 0 errors at all 17 widths.
- Performance: kavan-performance audit on a production build. Mobile ≥90, LCP ≤2.5 s, CLS ≤0.1, TBT ≤200 ms.
