# Carrot Bakes & Boba — Official Website

Informational business website for **Carrot Bakes & Boba** (*Carrot Artisan Bakery & Tea*) in Regina, Saskatchewan (`1920 D Francis St, Regina, SK S4N 6B3`).

- **GitHub Repository:** https://github.com/nileshrathod/carrot-bakes-and-boba
- **Production Branch:** `main`
- **Hosting Platform:** GitHub Pages (via GitHub Actions)
- **Production Website URL:** https://nileshrathod.github.io/carrot-bakes-and-boba/

The site introduces Carrot Bakes & Boba, showcases its drinks and bakery items with descriptions and reference prices, provides a uniform 4:3 photo gallery, and connects visitors to Google Maps directions, hours, phone contact, Instagram, and Facebook. It intentionally contains **no e-commerce, shopping cart, or payment processing**.

---

## Official Business References

- **Address:** 1920 D Francis St, Regina, SK S4N 6B3, Canada
- **Phone:** (306) 559-4546
- **Google Maps:** https://maps.app.goo.gl/RZkWz4tieymFNkjj6
- **Instagram:** https://www.instagram.com/carrotbakesboba/
- **Facebook:** https://www.facebook.com/carrotbakesboba/

---

## Technology Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 8 (production static output in `dist/`, configured with base path `/carrot-bakes-and-boba/`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) with automatic OS Light/Dark theme detection (`prefers-color-scheme`) and persistent manual theme toggle
- **Demo Admin Panel (`/admin`):** Client-side Content Management System stored locally in `localStorage` (configuration/text) and `IndexedDB` (uploaded images and short demo videos), with bulk multi-image upload, drag-and-drop gallery ordering, social/video embeds, backup JSON export/import, and reset to defaults. Changes are local to the active browser for client demonstrations and do not sync across devices.
- **Routing:** React Router v7 (`BrowserRouter` with `basename={import.meta.env.BASE_URL}` plus `public/404.html` SPA redirect for deep links and browser refreshes on GitHub Pages)
- **Icons:** `lucide-react` and custom brand icons (`GoogleMapsIcon`, `InstagramIcon`, `FacebookIcon`)
- **Maps Integration (Optional):** `@vis.gl/react-google-maps` (Maps JavaScript API + Places API New)

---

## Prerequisites & Local Development

- **Node.js:** `>= 20.19.0` (Node.js `22` pinned in `.node-version`)
- **Package Manager:** `npm` (reproducible installs via `package-lock.json`)

```bash
# 1. Install dependencies from package-lock.json
npm ci

# 2. Start local dev server (serves at http://localhost:3000/)
npm run dev

# 3. Type-check and build production bundle for /carrot-bakes-and-boba/
npm run check

# 4. Preview the built production bundle locally at http://localhost:4173/carrot-bakes-and-boba/
npm run preview
```

### Available Scripts (`package.json`)

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Vite dev server on port `3000` (base path `/`) |
| `npm run lint` | Run TypeScript type checking (`tsc --noEmit`) |
| `npm run build` | Build production static site into `dist/` (base path `/carrot-bakes-and-boba/`, source maps disabled) |
| `npm run preview` | Preview the built `dist/` bundle locally under `/carrot-bakes-and-boba/` |
| `npm run check` | Run `npm run lint` followed by `npm run build` |
| `npm run clean` | Remove `dist/` |

---

## GitHub Actions Workflows

This repository keeps validation and deployment clearly separated so CI checks are never mistaken for live deployments:

| Workflow | File | Triggers | Purpose |
| --- | --- | --- | --- |
| **Deploy to GitHub Pages** | `.github/workflows/deploy.yml` | Push to `main`, or manual **Run workflow** | Installs dependencies (`npm ci`), runs `npm run lint` (`tsc --noEmit`), builds `dist/` with `VITE_BASE_PATH=/carrot-bakes-and-boba/`, verifies `dist/index.html` and `dist/404.html`, uploads `dist/` as a Pages artifact, and deploys it to GitHub Pages. |
| **CI Build & Typecheck** | `.github/workflows/ci.yml` | Pull requests targeting `main`, or manual **Run workflow** | Runs `npm ci`, `npm run lint`, and `npm run build` without deploying. |

Both workflows use separate concurrency groups (`pages` vs `ci-*`) so they never conflict, and `deploy.yml` cancels superseded queued runs when multiple syncs happen back-to-back.

---

## One-Time Manual GitHub Repository Setup

Before the first automated deployment can publish, confirm these settings in your GitHub repository (`https://github.com/nileshrathod/carrot-bakes-and-boba`):

1. **Enable GitHub Actions as the Pages source:**
   - Go to **Settings → Pages**.
   - Under **Build and deployment → Source**, select **GitHub Actions** (not *Deploy from a branch*).
2. **Confirm GitHub Actions permissions:**
   - Go to **Settings → Actions → General → Workflow permissions**.
   - Ensure Actions are enabled for the repository (the workflow explicitly requests only `contents: read`, `pages: write`, and `id-token: write`).
3. **Optional — Enable Interactive Google Map on GitHub Pages:**
   - Go to **Settings → Secrets and variables → Actions → Variables → New repository variable**.
   - Name: `VITE_GOOGLE_MAPS_API_KEY`
   - Value: Your public Google Maps Platform API key restricted in Google Cloud Console by **HTTP referrer** (`https://nileshrathod.github.io/carrot-bakes-and-boba/*`) and restricted to **Maps JavaScript API** + **Places API (New)**.
   - Never commit API keys into Git. If you leave this variable unset, the website displays verified shop address details, hours, and direct Google Maps links cleanly.

---

## Syncing Future Updates from Google AI Studio

Whenever you edit text, menu items, styling, components, or product photos in Google AI Studio:

1. **Sync / Push from Google AI Studio** to the `main` branch of `nileshrathod/carrot-bakes-and-boba`.
   - Do not remove `.github/workflows/deploy.yml`, `.node-version`, `package-lock.json`, `public/404.html`, or `vite.config.ts`.
2. **Check Deployment Status on GitHub:**
   - Open https://github.com/nileshrathod/carrot-bakes-and-boba/actions.
   - Click the **Deploy to GitHub Pages** workflow run (not just *CI Build & Typecheck*).
   - Confirm both jobs — **Build Production Bundle** and **Deploy to GitHub Pages** — finish with green checkmarks.
3. **Verify the Live Website:**
   - Visit https://nileshrathod.github.io/carrot-bakes-and-boba/ and hard-refresh (`Ctrl+Shift+R` / `Cmd+Shift+R`).
   - Test navigating to `/menu`, `/bakery`, `/drinks`, `/gallery`, and `/visit`, and test refreshing the browser directly on a subpage (e.g. `/carrot-bakes-and-boba/drinks`).

To trigger a manual redeploy at any time without pushing a commit, open **Actions → Deploy to GitHub Pages → Run workflow → Branch: `main` → Run workflow**.

---

## Troubleshooting Common Issues

- **GitHub Pages still returns 404:**
  1. Check **Settings → Pages → Build and deployment → Source** is set to **GitHub Actions**.
  2. Check **Actions → Deploy to GitHub Pages** has completed at least one successful run on `main` (if you pushed before changing the Pages source setting, click **Run workflow** once to trigger deployment).
  3. Confirm you are visiting the exact subpath URL with trailing slash: `https://nileshrathod.github.io/carrot-bakes-and-boba/`.
- **Blank page or missing images / CSS on GitHub Pages:**
  - Verify `vite.config.ts` sets `base` to `/carrot-bakes-and-boba/` for production builds (`command === 'build'`) and that all local images in `src/data/siteConfig.ts` use ES module imports rather than hardcoded `/src/...` strings.
- **404 when refreshing a subpage like `/drinks` or `/visit`:**
  - Verify `public/404.html` and the route-restore script in `index.html` are intact and `dist/404.html` is included in the build artifact.
- **`npm ci` fails in GitHub Actions:**
  - Ensure `package-lock.json` is synchronized with `package.json` whenever dependencies change (`npm install` locally or in AI Studio, then sync both files together).
- **Private Repository Note:**
  - GitHub Pages on a **private** repository requires a paid GitHub plan (GitHub Pro, Team, or Enterprise). On a GitHub Free account, GitHub Pages requires the repository to be public. Also note that any browser-delivered frontend HTML, CSS, minified JS, and images remain inspectable in browser developer tools even when source maps are disabled.

---

## Product Photography Reference

Local product photos under `src/assets/images/` are temporary illustrative photographs. See [`IMAGE_AUDIT.md`](./IMAGE_AUDIT.md) for the complete item-by-item inventory and steps for replacing them with approved Carrot Bakes & Boba photographs.
