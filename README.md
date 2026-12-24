# Healthrytix website

The corporate website for healthrytix.com: Healthrytix ECO World, PriSEHAT and PriSEHAT Pulse.
React + TypeScript + Tailwind, built with Vite. Every page is pre-rendered to static HTML and served by nginx.

## Develop

```bash
npm install
npm run dev        # http://localhost:5173
```

## Build

```bash
npm run build      # type-check, build, then pre-render every route into dist/
```

`dist/` gets one `index.html` per route (`/eco-world/governix/index.html`, …), a `404.html` and a generated `sitemap.xml`.

## Where things live

| What | Where |
|---|---|
| Page copy | `src/content/` (`site.ts`, `ecoWorld.ts`, `places.ts`) and the page components in `src/pages/` |
| Routes, titles and meta descriptions | `src/routes.tsx` |
| SEO head (canonical, Open Graph, JSON-LD) | `src/lib/seo.ts` |
| Contact email and address | `src/content/site.ts` |
| Contact form (opens the visitor's email app) | `src/pages/Contact.tsx`, `src/lib/contact.ts` |
| PriSEHAT Pulse pilot facts, dates, quotas and consent wording | `src/content/pulse.ts` |
| Pulse pages (`/pulse/`, `/pulse/pilot/`, the two forms, pilot privacy and terms) | `src/pages/pulse/`, `src/components/pulse/` |
| Pulse application API client and UTM attribution | `src/lib/pulse-api.ts` |
| Pulse page assertions (run after a build) | `scripts/check-pulse.mjs` |
| Pulse attribution tests | `scripts/check-attribution.mjs` |
| Brand colours and fonts | `tailwind.config.js` |
| Logos and icons (PNG only) | `public/img/` |
| Pre-render script | `scripts/prerender.mjs` |

To add a page: create it in `src/pages/`, add a route in `src/routes.tsx`. It is pre-rendered and added to the sitemap automatically.

## Deploy (VPS)

```bash
git pull
docker compose up -d --build
```

The image builds the site and serves it with nginx on port 4173 inside the `n8n-stack_default` network,
the same container name and port as before, so the reverse proxy needs no change.
