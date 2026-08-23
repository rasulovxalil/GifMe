# GifMe — About Us

This Next.js application is the **"About Us"** section of the GifMe photo booth company website. It's deployed under the `/about-us` base path (see `next.config.ts`) and is meant to be mounted alongside the main GifMe site rather than run as a standalone homepage.

## Tech Stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **MUI (Material UI) v9** — primary UI/styling system (`sx` props, `ThemeProvider`)
- **next/image** & static imports for optimized, `basePath`-safe assets
- Custom web font: `bpg_banner_caps` (Georgian-friendly typeface, self-hosted in `app/fonts/`)

## Features

- **Responsive navbar** with a desktop menu and a mobile drawer (`app/Header/Navbar.tsx`)
- **EN / KA language switcher** — a shared `LanguageProvider` (`app/context/LanguageContext.tsx`) drives bilingual content across the Header, Services section, nav links, and footer
- **Bilingual content model** — all copy (hero text, service cards, nav labels, footer links) lives in `app/data.json` / data files as `{ en, ka }` pairs
- **Scroll-linked fade-in animation** for service cards on mobile, tied directly to scroll position (`app/Body/ServicesSection.tsx`)
- **Scroll indicator** on the hero, hidden on mobile / shown on desktop (`app/Header/ScrollIndicator.tsx`)

## Project Structure

```
app/
├── Header/
│   ├── Header.tsx           # Hero section wrapper (background, scroll fade)
│   ├── Navbar.tsx           # Top nav bar (desktop + mobile drawer, lang switcher)
│   ├── HeaderContent.tsx    # Hero title/description/contact info
│   ├── ScrollIndicator.tsx  # "Scroll" cue, desktop-only
│   ├── NavLinks.tsx         # Nav link data (bilingual)
│   └── Header.types.tsx     # Shared TS types for the Header module
├── Body/
│   └── ServicesSection.tsx  # Service cards grid (bilingual, scroll-fade on mobile)
├── Footer/
│   ├── Footer.tsx
│   ├── FooterData.tsx       # Footer service links (bilingual)
│   └── Footer.types.tsx
├── context/
│   └── LanguageContext.tsx  # Shared EN/KA language state (React Context)
├── lib/
│   └── basePath.ts          # Helper for basePath-safe asset URLs
├── Photos/                  # Source images (statically imported, not in /public)
├── fonts/                   # bpg_banner_caps font files
├── data.json                # Bilingual site content (hero + services)
├── layout.tsx
├── page.tsx
└── globals.css
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000/about-us](http://localhost:3000/about-us) — note the `/about-us` base path.

Other scripts:

```bash
npm run build   # production build
npm run start   # run the production build
npm run lint    # eslint
```

## Notes

- Local images (service card photos, logo) are **statically imported**, not served from `public/`, so they automatically resolve correctly under the `/about-us` base path.
- Language state is in-memory only (no persistence across reloads) — see `LanguageContext.tsx` if persistence is ever needed.
