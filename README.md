# Personal Digital CV — Bayu Dwi Cahyono

A Personal Digital CV website for **Bayu Dwi Cahyono** (**Network & Cybersecurity Engineer**), built with **Nuxt 4**, **Vue 3**, **TypeScript**, and **Tailwind CSS v4** for the *Manajemen Jaringan Telekomunikasi* assignment.

The site uses a dark editorial visual system (`#0E0F12` canvas, `#14161A` surface, `#F2F2EE` primary ink, `#AEB3BA` muted text, `#C7F03A` neon lime accent & full-bleed contrast band, `#23262B` hairlines) paired with `Inter Tight`, `Inter`, and `JetBrains Mono` typography, presenting all 8 CV sections defined in [`CONTENT.md`](CONTENT.md).

## Sections & Features

1. **Header & Navigation** — Fixed backdrop-blurred navigation bar with active-section scroll spy (`useScrollSpy`), skip-to-content link, and responsive mobile navigation drawer (`Escape` key support).
2. **Profile Hero** — Uppercase display headline, concise positioning tagline, quick navigation CTAs (`Get in Touch`, `View Projects`), pointer-reactive 3D-tilting 4:5 portrait frame (`/images/profile.webp`), 4-column facts strip, and continuous keyword ticker strip.
3. **About Me** — Asymmetric 2-column dark layout with scroll-reactive word highlighting across key technical domains (`prefers-reduced-motion` aware).
4. **Education** — Ruled academic timeline covering Politeknik Negeri Semarang (D4 Telecommunication Engineering) and SMK Tunas Harapan Pati (TKJ).
5. **Skills** — Full-bleed `#C7F03A` high-contrast band organizing 6 capability groups (`Cybersecurity`, `Networking & Telecom`, `Systems & Infrastructure`, `Programming & Web`, `Digital Commerce`, and `Non-Technical (Soft) Skills`).
6. **Experience** — Numbered editorial ledger covering roles at PT Datacomm Diangraha, Shirayuki Hime Store (Itemku.com), SMK Tunas Harapan Pati, and RSU Fastabiq Sehat PKU Muhammadiyah.
7. **Projects** — Sticky section rail paired with a ruled ledger of 9 engineering, security, networking, IoT, and web projects, featuring desktop cursor-following floating previews, mobile tap-to-expand preview accordions, tech stacks, and GitHub repository links.
8. **Certificates** — Cisco Networking Academy credential card listing 4 completed modules (OS Basics, CCNA ITN, Linux Unhatched, CCNA SRWE) with desktop hover previews and mobile accordion previews.
9. **Contact & Footer** — Safe public contact channels (`Email`, `GitHub`, `LinkedIn`), availability note, and oversized ghost wordmark.

## Tech Stack

- **Framework:** [Nuxt 4](https://nuxt.com/) (`^4.7.1`, `app/` directory structure, static prerendered `/` route)
- **UI & Language:** Vue 3 (`^3.5.46`, `<script setup lang="ts">`) + TypeScript (`^5.9.3`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite` `^4.3.5`) with custom CSS tokens in [`app/assets/css/main.css`](app/assets/css/main.css)
- **Typography:** `Inter Tight`, `Inter`, and `JetBrains Mono` via `@nuxt/fonts`
- **Icons:** `@iconify/vue` with a curated offline Phosphor (`ph:*`) SVG collection in [`app/data/phosphorIcons.ts`](app/data/phosphorIcons.ts)
- **Code Quality:** `@nuxt/eslint`, ESLint, and `vue-tsc` (`nuxt typecheck`)

## Project Structure

```text
app/
  assets/css/main.css        # Tailwind v4 theme, dark/lime tokens, and motion/reduced-motion rules
  components/                # Modular components for navigation, all 8 CV sections, and footer
  composables/useScrollSpy.ts
  data/cv.ts                 # Single source of truth for CV content & links
  data/phosphorIcons.ts      # Curated inline Phosphor SVG icon subset
  layouts/default.vue
  pages/index.vue            # Page composition and useSeoMeta configuration
  plugins/icons.ts
  types/cv.ts                # TypeScript domain interfaces
public/
  certificates/              # WebP previews for Cisco Networking Academy certificates
  images/
    profile.webp             # Hero portrait image
    projects/                # WebP/SVG previews for featured projects
  favicon.ico                # Multi-size fallback favicon
  favicon.svg                # Geometric B vector favicon
  robots.txt
  share.jpg                  # 1200x630 OpenGraph / Twitter social preview card
nuxt.config.ts
```

## Content & Privacy

- All CV content is managed centrally in [`app/data/cv.ts`](app/data/cv.ts) and documented in [`CONTENT.md`](CONTENT.md).
- Sensitive personal identifiers (NIM, class code, home/kost street address, phone number, or personal ID numbers) are intentionally excluded from the website and repository.

## Local Development & Verification

Install dependencies and prepare Nuxt types:

```bash
pnpm install
```

Start the local development server (`http://localhost:3000`):

```bash
pnpm dev
```

Run linting, typechecking, and production/static builds:

```bash
pnpm lint
pnpm typecheck
pnpm build
pnpm generate
pnpm preview
```

## Deployment (GitHub + Vercel)

1. Push the project to a **Public** GitHub repository.
2. Import the repository into [Vercel](https://vercel.com/new). Vercel automatically detects Nuxt/Nitro with zero extra configuration.
3. Deploy with the default Nuxt build (`nuxt build` or `nuxt generate`). [`nuxt.config.ts`](nuxt.config.ts) automatically resolves `VERCEL_PROJECT_PRODUCTION_URL` / `VERCEL_URL` (or `NUXT_PUBLIC_SITE_URL`) so `og:image` and `og:url` resolve cleanly on `*.vercel.app`.
