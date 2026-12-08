# AGENTS.md — `santoahorro.ar`

Operating instructions for AI coding agents working on **`santoahorro.ar`** across [`tomiambro/santoahorro-landing`](https://github.com/tomiambro/santoahorro-landing) and [`tomiambro/santoahorro-app`](https://github.com/tomiambro/santoahorro-app).

> **Single Source of Truth:** Product scope, personas, deal/payment model, roadmap, success metrics, monetization, `santoahorro-app` design system (Section 7), and `santoahorro-app` technical architecture (Section 8) live exclusively in [`santoahorro.ar — North Star Document`](https://linear.app/personal-tomiambro/document/santoahorroar-north-star-document-a0b78caaf6f6) (Linear Project: `santoahorro.ar`, Team key: `PER`). Read it before planning or implementing—do not duplicate its contents here.

---

## 1. Workflow, Git & Pull Request Rules

- **One ticket at a time:** Work sequentially through Linear issues. Stop as soon as the current ticket is ready for review—do **not** start the next ticket until the user approves.
- **Branch & PR workflow:** Always create a feature branch off `main`. Immediately after pushing the **first commit**, open a **Draft Pull Request** (`gh pr create --draft`) targeting `main` with the required `<TICKET-ID>: <Description>` title convention. Keep pushing verified commits to the draft PR while iterating, and mark it **Ready for Review** (`gh pr ready`) once all implementation, checks, and QA are complete. Never push directly to `main` and never merge a PR without explicit user approval.
- **PR Title Naming Convention (Required):** Prefix every PR title with the Linear ticket ID followed by a colon and a clear description:
  - Format: `<TICKET-ID>: <Description>`
  - Examples:
    - `PER-123: Updating the nav bar`
    - `PER-155: Build Nexbit-inspired landing page copy, sections & product visuals`
    - `PER-156: Implement waitlist capture with Cloudflare D1 and Turnstile`
- **Commit & push regularly:** Make small, logical, verified commits and push them frequently so progress is safely preserved if a session or quota limit is reached.
- **Keep Linear synchronized:**
  - When planning new work, attach each ticket's technical plan as a **Linear Document** linked to the issue (`issueId`).
  - Move the active ticket to **`In Progress`** when starting implementation.
  - Do **not** manually transition tickets to **`In Review`**—Linear's GitHub workflow handles this automatically when the PR is marked ready for review with the `<TICKET-ID>: <Description>` title convention.
- **Zero leaked secrets:** Never commit, print into repo files, or hardcode `LINEAR_API_KEY`, `CLOUDFLARE_API_TOKEN`, or any other credential.

---

## 2. Design System Separation (Do Not Mix)

The landing page and the web app intentionally use **two distinct visual systems**:

- **`santoahorro-landing`:** Strictly follows the **[Nexbit Webflow template](https://nexbit-temlis.webflow.io/)** and any reference screenshots attached to Phase 0 Linear tickets. **Never** apply `santoahorro-app`'s design system to the landing page.
- **`santoahorro-app`:** Strictly follows **Section 7** of the North Star Document.

---

## 3. Language & Copy Conventions

- **Code, technical specs, PR descriptions, commit messages, and Linear plans:** Write in **English**.
- **User-facing UI copy & domain terms:** Write in authentic **Argentine Spanish (`español rioplatense`)**, preserving local terms (`Comprador`, `Vendedor`, `Grupo Familiar`, `Oficial`, `Vecinos`, `Comercio`, `tope de reintegro`, `verdulería`, `carnicería`, `panadería`, `farmacia`, `chino`, `almacén`, `"¿Está disponible este descuento?"`, `"Cómo llegar"`).
- **Zero placeholder leakage:** Never ship Lorem Ipsum or leftover template branding (`Nexbit`, `Temlis`, Webflow CDN URLs).

---

## 4. Phase 0 & `santoahorro-landing` Guardrails

*(For all `santoahorro-app` product & architecture specs, refer to the North Star Document in Linear.)*

- **Launch Geography (Phase 0 & Phase 1):** **AMBA (CABA y Gran Buenos Aires: Zona Norte, Oeste y Sur)** — `Oficial` scrapers and `Vecinos` submissions cover all of AMBA, with initial manual neighborhood seeding focused on CABA + Zona Norte / San Martín.
- **Landing Stack & Waitlist Exception:** `santoahorro-landing` uses Vite + TypeScript + Tailwind CSS on **Cloudflare Pages** (free plan; `wrangler.toml` must use Pages-compatible keys only—no Worker `main`/`routes`). Lightweight **Cloudflare Pages Functions + D1/KV** + Turnstile are permitted *exclusively* for the Phase 0 waitlist (`PER-156`) so Phase 0 stays decoupled from the Phase 1 Django backend.
- **Cloudflare Pages & CI Deploys:** `santoahorro.ar` is live on Cloudflare Pages; pushes to `main` deploy to production and same-repo PRs deploy preview URLs. Keep deploy steps gracefully gated when Cloudflare secrets are unavailable (e.g., fork PRs).

---

## 5. Verification & Review Standards

- **Before opening or updating a PR:** Run all lint, typecheck, build, and automated test suites cleanly (`0` errors/warnings).
- **UI & Visual QA:** Verify UI changes in headless Chrome / Playwright across desktop (`1440×900`), tablet (`768×1024`), and mobile (`390×844` and `375×667`), confirming:
  - Zero console errors, uncaught page errors, or failed network requests.
  - Zero horizontal overflow (`scrollWidth <= innerWidth`).
  - Interactive flows work end-to-end and visually inspect captured screenshots before asking for user review.
- **Review Handoff:** For UI PRs, provide screenshots and/or a standalone interactive preview artifact so the user can review the experience directly before merging or deploying.
- **Environment Tooling Note:** On npm 12+ environments that block native install scripts locally, keep CI workflows using plain `npm ci` (Node 22 / npm 10 compatibility).
