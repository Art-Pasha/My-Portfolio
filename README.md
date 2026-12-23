<div align="center">

# Pavlo Artemenko — Portfolio & Interactive ATS Resume

**Junior Frontend / Fullstack Developer • React 19 • Next.js • TypeScript**

[![Next.js](https://img.shields.io/badge/Next.js-15-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-149ECA?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vitest](https://img.shields.io/badge/Tests-26%20passing-4ADE80?style=for-the-badge&logo=vitest&logoColor=black)](#local-setup--testing)
[![Vercel](https://img.shields.io/badge/Hosted%20on-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/)

[About](#about-the-project) •
[Key Features](#key-features) •
[Featured Projects](#featured-projects) •
[Tech Stack](#tech-stack--architecture) •
[Security](#security-highlights) •
[Local Setup](#local-setup--testing) •
[Contacts](#contacts)

</div>

---

## About the Project

Personal developer portfolio and interactive resume for **Pavlo Artemenko** — a Junior Frontend / Fullstack Developer based in **Odesa, Ukraine**.

The site is designed for recruiters, engineering managers, and visitors to quickly review technical skills, explore live applications and source code, switch between **English (`EN`)** and **Ukrainian (`UA`)**, and download an up-to-date **ATS-compliant PDF resume** in a single click.

---

## Key Features

- **Instant Standard ATS PDF Resume (`@react-pdf/renderer`):**
  - Generates a clean, single-column, white-background ATS-friendly PDF resume directly from the live portfolio dataset (`content/portfolio.json`).
  - Supports both **English** and **Ukrainian** (with embedded `Noto Sans` Cyrillic fonts, selectable Unicode text, and clickable hyperlinks).
  - Dynamically imported only on click, keeping the initial page bundle lightweight (`116 kB` First Load JS).
- **Interactive Project Showcase & Case Studies:**
  - Real high-resolution screenshots of all 7 live projects with category filtering (`All`, `Fullstack`, `Next.js`, `React`, `Team Projects`, `HTML / CSS / JS`).
  - Expandable **Case Study modal** detailing the challenge, personal contribution, and key highlights alongside direct **Live Demo** and **GitHub** links.
- **Bilingual Interface (`EN / UA`):**
  - Full interface, resume, project descriptions, and PDF output switch seamlessly between English and Ukrainian with `localStorage` persistence.
- **Fluid Responsive Design (`320px` → Desktop):**
  - Mobile-first fluid layout using CSS `clamp()` and responsive grids with zero horizontal overflow from `320px` smartphones up to wide desktop monitors.
- **Recruiter-Friendly Contacts, SEO & Analytics:**
  - One-click **Copy** buttons for Email, Telegram, and Phone with instant confirmation.
  - Dynamic **OpenGraph social card** (`opengraph-image.tsx`), `sitemap.xml`, `robots.txt`, and privacy-friendly **Vercel Web Analytics**.
- **Zero-Database Content Architecture:**
  - Powered by a single validated JSON data source (`content/portfolio.json`) with an authenticated 3-tab Owner Mode (Create/Edit/Delete projects, Edit Resume & Skills, Update Contacts & Photo) publishing via GitHub API and automatic Vercel redeployments.

---

## Featured Projects

| Project | Role & Highlights | Tech Stack | Links |
|---|---|---|---|
| **CredHub** | Personal cloud vault for diplomas & documents with PDF/Word/Excel previews, ZIP export, share links, and 58 Vitest tests | Next.js 15, React 19, TypeScript, Prisma 6, Supabase, Vitest | [Live Demo](https://credhub-psi.vercel.app) • [GitHub](https://github.com/Art-Pasha/CredHub) |
| **Travel Ukraine** | Team final project — built responsive Footer & User Profile editor (avatar, name, email, password) | Next.js, React 19, TypeScript, CSS, REST API | [Live Demo](https://travel-ukraine-final-project-fronte.vercel.app/) • [GitHub](https://github.com/Diliri/travel-ukraine-final-project-frontend) |
| **RentalCar** | Car rental catalog with filtering, vehicle details, booking validation, and toast feedback | Next.js, React 19, TypeScript, TanStack Query, React Hook Form | [Live Demo](https://rental-car-ap-pava.vercel.app) • [GitHub](https://github.com/Art-Pasha/rental-car) |
| **NoteHub** | Full-stack note app with Auth, SSR, parallel/intercepting routes, Zustand persist, and React 19 actions | Next.js, React 19, TypeScript, Zustand, Auth / SSR | [Live Demo](https://09-auth-psi-one.vercel.app) • [GitHub](https://github.com/Art-Pasha/09-auth) |
| **Movie Search App** | TMDB movie search SPA with TanStack Query caching and pagination | React, TypeScript, TanStack Query, react-paginate | [Live Demo](https://04-react-query-ap-pava.vercel.app) • [GitHub](https://github.com/Art-Pasha/04-react-query) |
| **Paws' Hut / Хатинка Лапок** | Team pet adoption site — built responsive footer and adaptive modal system with POST requests & SweetAlert2 | HTML5, CSS3, JavaScript, SweetAlert2 | [Live Demo](https://diliri.github.io/js-project-dream-team-6/) • [GitHub](https://github.com/Diliri/js-project-dream-team-6) |
| **Mixture of Enthusiasm** | Collaborative responsive landing page with interactive JS & GitHub Actions auto-deploy | HTML5, CSS3, JavaScript, Vite | [Live Demo](https://art-pasha.github.io/Mixture-of-Enthusiasm-clone/) • [GitHub](https://github.com/Art-Pasha/Mixture-of-Enthusiasm-clone) |

---

## Tech Stack & Architecture

- **Framework:** Next.js 15 (App Router) + React 19
- **Language:** TypeScript (strict mode)
- **PDF Engine:** `@react-pdf/renderer` (client-side dynamic import + local `Noto Sans` TTF fonts)
- **Styling:** Custom CSS with fluid `clamp()` typography and responsive grid breakpoints from `320px`
- **Icons:** `lucide-react`
- **Testing:** Vitest (data integrity, i18n completeness, PDF helpers, auth/session tokens, mutation validation, and security checks)
- **Deployment:** Vercel (static prerendered frontend + serverless API routes)

```text
├── content/portfolio.json        # Single structured data source (EN & UA)
├── public/
│   ├── fonts/                    # Local Noto Sans TTF fonts (Latin + Cyrillic)
│   └── images/                   # Profile portrait and project preview cards
├── src/
│   ├── app/                      # Next.js App Router pages, styles & API routes
│   ├── components/               # UI sections, Owner Panel modal & ATS PDF generator
│   ├── lib/                      # Data validation, i18n, auth, rate limiter & publisher
│   └── types/                    # Strict TypeScript interfaces
└── tests/                        # Automated Vitest test suites
```

---

## Security Highlights

- **HTTP Security Headers:** `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, and `Permissions-Policy`.
- **Authentication & Sessions:** Timing-safe password verification (`crypto.timingSafeEqual`) with HMAC-SHA256 signed `HttpOnly`, `SameSite=Lax`, `Secure` cookies.
- **Brute-Force & CSRF Protection:** Per-IP login rate limiting (`429 Too Many Requests` + `Retry-After`) and strict same-origin `Origin`/`Host` verification on mutating endpoints.
- **Upload & URL Validation:** Raster-only image uploads (`PNG`, `JPG`, `WEBP`, max 2 MB) verified by binary magic bytes (blocking SVG script injection and spoofed files), plus strict `https://` URL parsing.
- **No Exposed Secrets:** Environment variables (`.env*`) are excluded from version control; see `.env.example` for optional deployment configuration (`ADMIN_PASSWORD`, `GITHUB_TOKEN`).

---

## Local Setup & Testing

```bash
# 1. Install dependencies
npm install

# 2. Run development server (http://localhost:3000)
npm run dev

# 3. Run automated tests, typecheck, lint, and production build
npm test
npm run typecheck
npm run lint
npm run build
```

> On Windows PowerShell with restricted script policy, use `npm.cmd` / `npx.cmd`.

---

## Contacts

Open to **Junior Frontend / Fullstack Developer** opportunities (remote or hybrid in Odesa, Ukraine):

- **Email:** [artemnko67@gmail.com](mailto:artemnko67@gmail.com)
- **Telegram:** [@PashaArtem](https://t.me/PashaArtem)
- **LinkedIn:** [Pavlo Artemenko](https://www.linkedin.com/in/pasha-artemenko-8a3a64413/)
- **GitHub:** [Art-Pasha](https://github.com/Art-Pasha)
- **Phone:** +38 098 315 33 86
