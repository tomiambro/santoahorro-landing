# santoahorro.ar — Landing Page

Marketing landing page and waitlist site for **santoahorro.ar**, hosted on **Cloudflare Pages**.

## Design Reference

This repository's visual design is modeled after the **[Nexbit Webflow template](https://nexbit-temlis.webflow.io/)** (`src/styles/nexbit-tokens.css` & `src/styles/main.css`), intentionally kept separate from `santoahorro-app`'s product design system.

## Local Development

```bash
# Install dependencies (use plain npm ci in CI / Node 22 npm 10;
# locally on npm 12+ you can inspect/approve install scripts if needed)
npm install

# Start Vite dev server
npm run dev

# Run lint, typecheck, and production build
npm run lint
npm run typecheck
npm run build

# Preview static dist + Cloudflare Pages Functions (/api/health, /api/waitlist) locally with D1:
cp .dev.vars.example .dev.vars
npm run db:migrate:local
npm run cf:dev:local
```

Local Cloudflare preview runs at `http://localhost:8788` (including `/api/health` and `/api/waitlist`).

## Cloudflare Pages Production Setup

1. Create a **Cloudflare Pages** project named `santoahorro-landing` (direct upload / GitHub Actions workflow).
2. Bind custom domains `santoahorro.ar` and `www.santoahorro.ar` to the project (`public/_redirects` redirects `www` to apex `santoahorro.ar`).
3. Add the following **GitHub Actions Repository Secrets** in `tomiambro/santoahorro-landing`:
   - `CLOUDFLARE_API_TOKEN` (with *Cloudflare Pages: Edit* permission)
   - `CLOUDFLARE_ACCOUNT_ID`
4. **Waitlist D1 + Turnstile Setup (`PER-156`):**
   - Create a D1 database named `santoahorro-waitlist` (`npx wrangler d1 create santoahorro-waitlist`) and apply the schema (`npx wrangler d1 execute santoahorro-waitlist --remote --file=migrations/0001_waitlist.sql`).
   - Bind `WAITLIST_DB` under `[[d1_databases]]` and set the public `TURNSTILE_SITE_KEY` under `[vars]` in `wrangler.toml` (Cloudflare Pages manages bindings via `wrangler.toml` when present).
   - Create a **Cloudflare Turnstile** widget for `santoahorro.ar` and `santoahorro-landing.pages.dev` (without `*.`; Cloudflare automatically covers all subdomains), then set **`TURNSTILE_SECRET_KEY`** as an encrypted secret in **Cloudflare Dashboard → Settings → Variables and Secrets** (or `npx wrangler pages secret put TURNSTILE_SECRET_KEY --project-name=santoahorro-landing`).
   - Export waitlist CSVs anytime via `./scripts/export-waitlist.sh` (`--local` for local D1).
5. **Google Analytics 4 (`PER-177`):**
   - Add a **GitHub Actions Repository Variable** named `VITE_GA_MEASUREMENT_ID` (`G-XXXXXXXXXX`) under **Settings → Secrets and variables → Actions → Variables**.
   - GA4 is injected only on pushes to `main` and guarded at runtime to run exclusively on `santoahorro.ar` / `www.santoahorro.ar` (PR previews and local dev send zero events).
6. Subsequent pushes to `main` automatically deploy to production, and pull requests deploy preview branches.
