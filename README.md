# Aptli (v2)

Marketing site for **Aptli**, a hotel profit intelligence platform ([aptli.ai](https://aptli.ai)).

- **Design and animation** come from the first build (`../Aptil`): paper and ink grounds, the red `#ec5224` accent, the preloader, mask-rise hero lines, `data-reveal` entries and the footer tiles. "How it works" is three static cards (no scroll effects, at the client's request).
- **Content and section order** come from the live site, aptli.ai (read on 11 Dec 2026): Hero, partner strip, Mission & Values, Outcomes, How it works, FAQs and Request Access, plus the three legal pages.

## Commands

| Command                       | What it does                                              |
| ----------------------------- | --------------------------------------------------------- |
| `npm run dev`                 | Dev server on http://localhost:3000                       |
| `npm run build` / `npm start` | Production build / serve it                               |
| `npm run check`               | Lint + typecheck + format check (run before every commit) |
| `npm run format`              | Format everything with Prettier (sorts Tailwind classes)  |
| `npm run lint:fix`            | Auto-fix lint issues                                      |

## Stack (pinned exact versions)

| Package                     | Version |
| --------------------------- | ------- |
| next                        | 16.5.1  |
| react / react-dom           | 19.3.1  |
| tailwindcss                 | 4.3.5   |
| @tailwindcss/turbopack      | 4.3.5   |
| gsap                        | 3.15.1  |
| @gsap/react                 | 2.1.2   |
| lenis                       | 1.3.30  |
| motion                      | 15.0.2  |
| clsx                        | 2.1.1   |
| tailwind-merge              | 3.7.3   |
| typescript                  | 5.9.3   |
| eslint                      | 10.16.0 |
| eslint-config-next          | 16.5.1  |
| prettier                    | 3.10.2  |
| prettier-plugin-tailwindcss | 0.8.1   |
| babel-plugin-react-compiler | 1.0.0   |
| schema-dts                  | 2.1.0   |

- **Next.js App Router** with React Compiler, Cache Components and Turbopack
- **Tailwind CSS v4** (CSS-first `@theme` tokens in `src/app/globals.css`), 16 desktop-first `max-bp*` breakpoints
- **GSAP** (ScrollTrigger, SplitText, Draggable, Inertia) with **Lenis** on the GSAP ticker, and **Motion** with LazyMotion
- Fonts: Plus Jakarta Sans (headings) and Inter (body), self-hosted through `next/font`

## Where things live

- Business facts, nav, CTAs and routes: `src/lib/site.ts`
- Page copy: `src/content/home.ts`, `src/content/legal.ts`
- Sections: `src/components/sections/home/`
- Photo licences (Pexels): `docs/image-licenses.md`

Project rules for people and AI agents are in `AGENTS.md`.

## Before launch

- [ ] **Form delivery:** `src/app/api/request-access/route.ts` only validates and logs. Connect email (to sales@aptli.ai) or a CRM.
- [ ] **Client to confirm:** the drafted "Guest Visibility" examples in `src/content/home.ts`. The live tab is empty.
- [ ] **Client to confirm:** the privacy policy contact `sales@aptli.com` (copied from the live site). Everywhere else uses `sales@aptli.ai`.
- [ ] **Client to confirm:** the hero stat "$3K+ average recovery in first 90 days". The live site shows an asterisk with no footnote.
- [ ] Set `NEXT_PUBLIC_SITE_URL` in the hosting environment.
- [ ] Add a 1200×630 `opengraph-image` in `src/app/`.
- [ ] Responsive audit (0 errors) and performance audit (budgets pass) on the production build.
