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

# Preview static dist + Cloudflare Pages Functions (/api/health) locally
npm run cf:dev
```

Local Cloudflare preview runs at `http://localhost:8788` (including `/api/health`).

## Cloudflare Pages Production Setup

1. Create a **Cloudflare Pages** project named `santoahorro-landing` (direct upload / GitHub Actions workflow).
2. Bind custom domains `santoahorro.ar` and `www.santoahorro.ar` to the project (`public/_redirects` redirects `www` to apex `santoahorro.ar`).
3. Add the following **GitHub Actions Repository Secrets** in `tomiambro/santoahorro-landing`:
   - `CLOUDFLARE_API_TOKEN` (with *Cloudflare Pages: Edit* permission)
   - `CLOUDFLARE_ACCOUNT_ID`
4. Subsequent pushes to `main` automatically deploy to production, and pull requests deploy preview branches.
