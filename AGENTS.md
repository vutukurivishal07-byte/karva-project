# Karva — The Charcoal Fusion (Website)

Next.js 14 (App Router) + React 18 + TypeScript + Tailwind CSS 3.

## Run

```bash
cd /root/karva
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint     # eslint
```

## Project layout

```
src/
  app/            # routes, layout, SEO (sitemap/robots/manifest), 404
  components/      # Navbar, Hero, About, Menu, Gallery, Location, Contact, FloatingActions
    ui/           # Button, SectionHeading (reusable primitives)
  data/           # business.ts, menu.ts, gallery.ts (single source of truth)
public/           # icon.svg
opencode.json     # 6 agents + default_agent
.opencode/agent/  # the 6 agent prompts
```

## The 6 agents

Defined in `opencode.json` and `.opencode/agent/`. All use `mode: all` (switchable primary + usable as subagents). `default_agent: project-manager`.

| Agent | Purpose | Owns |
| --- | --- | --- |
| `project-manager` | Coordinates, plans, delegates, reviews | Planning, task breakdown, code review |
| `ui-ux-designer` | Layout, visuals, responsive, a11y | Component JSX + Tailwind classes, design tokens |
| `frontend-developer` | Builds Next.js/React code | Pages, components, state, routing, performance |
| `content-seo` | Copy + search visibility | Metadata, schema.org Restaurant JSON-LD, sitemap, OG/Twitter |
| `qa-tester` | Quality, responsive, a11y, cross-browser | Test plan, bug reports, sign-off |
| `devops-deployment` | Git, CI/CD, hosting, domain | GitHub Actions, Vercel/Netlify, DNS, SSL, rollback |

Each agent's prompt embeds the project facts (name, address, phone, Instagram, map link, 4.8★ rating, opening hours) so every agent works from the same source of truth.

## Source of truth

- `src/data/business.ts` — name, address, phone, hours, social links, map link, stall photo URL. **Import, never hardcode.**
- `src/data/menu.ts` — real menu: BBQ Kebabs & Tikka, Charcoal Shawarma, Charcoal Chicken & Grills, Kabsa & Biryani, Sides & Sauces. Prices confirmed from Swiggy + Instagram @karva.in reels.
- `src/data/gallery.ts` — gallery images (real Karva storefront photo from Swiggy + curated Unsplash food shots; replace Unsplash shots with real Karva photos when available).

## Content status (placeholders replaced)

- ✅ Menu items & prices — real charcoal-grill menu (Angara Chicken Kebab ₹179, Smoked BBQ Chicken Tikka ₹199, Peri Peri Charcoal Shawarma ₹149, Charcoal Chicken Half ₹300 / Full ₹500, Chicken Biryani ₹200, etc.).
- ✅ Opening hours — confirmed via Google Maps: daily 5 PM–12 AM, Sat/Sun 5 PM–1 AM.
- ⚠️ Gallery photos — 1 real Karva storefront photo (Swiggy) + curated Unsplash food shots. Drop real Karva food photos into `/public/` and update `src/data/gallery.ts` when available.
- ✅ `siteUrl` in `src/app/layout.tsx` and sitemap/robots — `https://karva.in` (domain is live).

## SEO done

- `metadata` + `viewport` exports in `layout.tsx`.
- Schema.org `Restaurant` JSON-LD (name, address, phone, hours, geo, rating, cuisine, map, Instagram).
- `sitemap.ts`, `robots.ts`, `manifest.ts`.
- Open Graph + Twitter card.

## Deploy

Vercel (preferred): import the repo, framework preset Next.js, build `npm run build`. Add custom domain + SSL in the Vercel dashboard. See the `devops-deployment` agent for the full runbook.

## Conventions

- TypeScript strict. No `any`.
- Server Components by default; `"use client"` only for interactive bits.
- Tailwind utility classes; custom colors (`charcoal`, `ember`, `amber`, `cream`, `muted`, `line`) via `tailwind.config.ts`.
- Verify with `npm run lint` and `npm run build` before declaring done.