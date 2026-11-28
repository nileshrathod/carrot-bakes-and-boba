# Carrot Bakes & Boba — Business Showcase Website

Informational business website for **Carrot Bakes & Boba** (*Carrot Artisan Bakery & Tea*) in Regina, Saskatchewan (`1920 D Francis St, Regina, SK S4N 6B3`).

The site introduces the shop, showcases its drinks and bakery products with descriptions and reference menu prices, displays a consistent 4:3 photo gallery, and helps visitors find directions, hours, phone contact, and official social media pages. It intentionally contains **no e-commerce, shopping cart, or payment functionality**.

## Official Business References

- **Address:** 1920 D Francis St, Regina, SK S4N 6B3, Canada
- **Phone:** (306) 559-4546
- **Google Maps:** https://maps.app.goo.gl/RZkWz4tieymFNkjj6
- **Instagram:** https://www.instagram.com/carrotbakesboba/
- **Facebook:** https://www.facebook.com/carrotbakesboba/

---

## Technology Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 8 (static SPA output to `dist/`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) with light mode default and persistent dark mode toggle
- **Routing:** React Router v7 (`BrowserRouter` with automatic `import.meta.env.BASE_URL` basename support)
- **Icons:** `lucide-react` plus custom brand icons (`GoogleMapsIcon`, `InstagramIcon`, `FacebookIcon`)
- **Maps Integration (Optional):** `@vis.gl/react-google-maps` (Maps JavaScript API + Places API New)

This project is a **100% static frontend application** — it does not require a Node.js server or backend database in production.

---

## Prerequisites

- **Node.js:** `>= 20.19.0` (Node.js `22` LTS recommended; pinned in `.node-version`)
- **Package Manager:** `npm` (ships with Node.js; lockfile tracked in `package-lock.json`)

---

## Local Development

1. **Install dependencies reproducibly:**
   ```bash
   npm ci
   ```
   *(Or `npm install` if modifying dependencies.)*

2. **Optional environment configuration:**
   Copy `.env.example` to `.env.local` if you want to enable the embedded Google Map locally:
   ```bash
   cp .env.example .env.local
   ```
   Set `VITE_GOOGLE_MAPS_API_KEY` inside `.env.local`. Never commit `.env` or `.env.local`.

3. **Start the local development server:**
   ```bash
   npm run dev
   ```
   The site runs at `http://localhost:3000`.

---

## Available Scripts

All scripts are defined in `package.json`:

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Vite development server on port `3000` |
| `npm run lint` | Run TypeScript type checking (`tsc --noEmit`) |
| `npm run build` | Build production static bundle into `dist/` (source maps disabled) |
| `npm run preview` | Serve the built `dist/` folder locally to verify production output |
| `npm run check` | Run type checking followed by a production build (`npm run lint && npm run build`) |
| `npm run clean` | Remove the `dist/` build output directory |

No external aggregation scripts or code-generation scripts are required to build this project.

---

## Environment Variables

| Variable | Required? | Purpose |
| --- | --- | --- |
| `VITE_GOOGLE_MAPS_API_KEY` | Optional | Public client-side Google Maps Platform API key enabling the embedded map and live Google Maps listing hours/photos. If omitted, the site gracefully displays verified shop address, reference hours, and direct Google Maps links. |
| `VITE_BASE_PATH` | Optional | Public base path for assets and routes. Defaults to `/` (standard for root-domain hosting such as Cloudflare Pages). Set e.g. `/subpath/` only if deploying under a subdirectory. |

### Securing `VITE_GOOGLE_MAPS_API_KEY`
Because Vite `VITE_*` variables are embedded in the client-side browser bundle, restrict your Google Maps API key in Google Cloud Console:
1. Set **Application restrictions** to **Websites (HTTP referrers)** and allow only your deployment domain(s) (e.g. `https://<your-project>.pages.dev/*` and your custom domain).
2. Set **API restrictions** to only **Maps JavaScript API** and **Places API (New)**.

---

## Uploading to a Private GitHub Repository

Keep your source repository **Private** on GitHub:

1. Create a new **Private** repository on GitHub (do not initialize it with a README or `.gitignore` since this project already includes them).
2. From the project root on your computer, initialize Git and push:
   ```bash
   git init
   git branch -M main
   git add .
   git commit -m "Initial Carrot Bakes & Boba website"
   git remote add origin <YOUR_PRIVATE_GITHUB_REPO_URL>
   git push -u origin main
   ```
3. Verify `.env`, `.env.local`, `node_modules/`, `dist/`, and `.aistudio/` are **not** committed (`.gitignore` excludes all of them automatically).

---

## Deploying to Cloudflare Pages

Cloudflare Pages supports deploying directly from a **private GitHub repository** — you do **not** need to make your GitHub repository public.

> **Commercial / Free Plan Note:** Before launching commercially, confirm that Cloudflare Pages' current Free plan terms cover your intended commercial demonstration or production usage.

### Recommended Cloudflare Pages Settings

| Setting | Value |
| --- | --- |
| **Framework preset** | `Vite` (or `None` with the values below) |
| **Production branch** | `main` |
| **Build command** | `npm run build` |
| **Build output directory** | `dist` |
| **Root directory** | `/` (project root) |
| **Node.js version** | `22` (detected automatically via `.node-version`, or set `NODE_VERSION=22`) |

### Environment Variables in Cloudflare Pages
In **Workers & Pages → Your Project → Settings → Variables and Secrets**:
- Optionally add `VITE_GOOGLE_MAPS_API_KEY` for Production (and Preview if desired).
- Leave `VITE_BASE_PATH` unset (defaults to `/`).

### Single-Page Application (SPA) Routing
This project uses React Router (`BrowserRouter`) and intentionally does **not** include a `public/404.html` file. Per Cloudflare Pages' built-in SPA behavior, any route that does not match a static file (`/menu`, `/bakery`, `/drinks`, `/gallery`, `/visit`, `/about`, `/contact`, `/faq`, `/privacy`, or browser refreshes on any route) automatically serves `/index.html` with HTTP `200`, allowing React Router to render the matching page or the in-app `NotFoundPage`.

### Continuous Integration & Future Updates
- **GitHub Actions (`.github/workflows/ci.yml`):** Automatically runs `npm ci`, `npm run lint`, and `npm run build` on every push or pull request to `main` to catch TypeScript or build regressions early. It does **not** deploy to GitHub Pages or expose secrets.
- **Updating the live site:** Once connected to Cloudflare Pages, simply push commits to your private `main` branch (`git push`). Cloudflare Pages automatically rebuilds and publishes the updated `dist/` bundle.

---

## Source Code & Privacy Notes

- Keeping the GitHub repository **private** protects your original TypeScript source code, commit history, and project documentation.
- Production source maps are disabled (`build.sourcemap: false` in `vite.config.ts`) and no private files or `.env` files are copied into `dist/`.
- **Important reality of web publishing:** Any static website delivered to a visitor's browser must send HTML, CSS, minified JavaScript, and images to render on screen. Keeping the repository private and disabling source maps prevents direct source exposure, but browser-delivered frontend assets can always be inspected in browser developer tools.

---

## Known Limitations & Content Maintenance

- **Temporary Product Photography:** Local product images under `src/assets/images/` are temporary illustrative photographs. See [`IMAGE_AUDIT.md`](./IMAGE_AUDIT.md) for the complete item-by-item inventory and instructions for swapping in approved Carrot Bakes & Boba shop photos.
- **Contact & Custom Cake Forms:** Because this is a static frontend without a backend email server, the Contact and Custom Cake Inquiry forms run in interactive client-side preview mode and direct visitors to call `(306) 559-4546` or message `@carrotbakesboba` on Instagram/Facebook.
- **Google Maps Key:** Without `VITE_GOOGLE_MAPS_API_KEY`, the interactive map and live Google Maps photo strip fall back cleanly to verified address details, reference hours, and external links to the official Google Maps listing.
