# Tellinex Website — Setup and Deployment

## Local development

```bash
npm ci
npm run dev          # http://localhost:5173 (client render)
npm run build        # contract checks + client build + SSR build + prerender
npm run release:check
```

## How the build works

`npm run build` runs the public-form and security-header contract checks, then:

1. `vite build` — client bundle into `dist/`.
2. `vite build --ssr src/entry-server.tsx --outDir dist-ssr` — server render bundle.
3. `node scripts/prerender.mjs` — renders every route in `src/app/content/site.ts` to
   `dist/<route>.html` (home → `dist/index.html`) with its own title, description and canonical,
   plus `dist/404.html`. `dist-ssr/` is deleted afterwards.

The browser hydrates the prerendered HTML (`src/main.tsx`). To add a page: add the route in
`src/app/App.tsx` **and** its metadata in `ROUTES` (`src/app/content/site.ts`), and add it to
`public/sitemap.xml`.

## Deployment (Cloudflare Pages)

Production is `tellinex.com` / `www.tellinex.com` on the Cloudflare Pages project `tellinex-website`.

- **GitHub `main` is the only source.** `.github/workflows/deploy-production.yml` builds and deploys
  on every push to `main` and records the commit SHA. Merging a PR into `main` is a production deploy
  and needs a founder GO.
- Repository secrets: `CLOUDFLARE_API_TOKEN`, `VITE_SUPABASE_ANON_KEY`.
  Repository variables: `CLOUDFLARE_ACCOUNT_ID`, `VITE_PUBLIC_FORM_ENDPOINT`,
  `VITE_TURNSTILE_SITE_KEY`, `VITE_SUPABASE_URL`.
- Server-only Pages secrets (`ANTHROPIC_API_KEY`, `TURNSTILE_SECRET_KEY`,
  `TURNSTILE_EXPECTED_HOSTNAMES`) are set on the Pages project, never in GitHub.
- Routing: Cloudflare Pages serves `dist/services.html` at `/services`. There is deliberately no
  SPA catch-all in `public/_redirects`, so unknown paths get `dist/404.html` with a 404 status.
- Every production deploy gets a receipt in `docs/DEPLOYMENT_RECEIPTS.md`.

Do not deploy by hand from a laptop (`wrangler pages deploy`), and do not introduce Netlify or
Vercel deployment paths.

## QR code routing

Flyers point at `tellinex.com`. The Register Interest form is at `/register`.

## Brand assets in /public

| File | Usage |
|---|---|
| `brand/tellinex-logo-ink.svg` | Logo on light backgrounds (cropped from `2.svg`) |
| `brand/tellinex-logo-white.svg` | Logo on dark backgrounds (cropped from `Logo.svg`) |
| `Favicon.svg` | Browser tab icon |
| `1.svg`, `2.svg`, `4.svg`, `Logo.svg` | Original designer artwork |

## Tech stack

Vite + React 18 + TypeScript, React Router 7, Tailwind CSS v4 on the TXS tokens in
`src/styles/tellinex-tokens.css`, self-hosted Manrope (`@fontsource-variable/manrope`, OFL-1.1),
build-time prerender with `react-dom/server`.
