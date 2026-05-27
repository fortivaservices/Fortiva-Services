# Fortiva Services — Official Website

Production website for Fortiva Services, built from scratch with Next.js 15, TypeScript, and Tailwind CSS.

## Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion** (restrained scroll animations)
- **Zod** (contact form validation)

## Getting started

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
src/
├── app/              # Routes, layout, API, sitemap, robots
├── components/       # UI, layout, and page sections
├── content/          # Editable copy (site.json, services.json)
├── lib/              # Utilities, metadata, form validation
└── types/            # Shared TypeScript types
```

## Updating content

All copy lives in JSON — no component edits required:

| File | Contents |
|------|----------|
| `src/content/site.json` | Company info, navigation, page copy, contact details |
| `src/content/services.json` | Service listings and detail page content |

Add a new service by adding an object with a unique `slug` to `services.json`. The `/services/[slug]` route is generated automatically.

## Brand assets to replace

- [ ] Logo → `public/images/logo.svg` (update `Header` and `Footer`)
- [ ] Brand colors → CSS variables in `src/app/globals.css`
- [ ] OG image → `public/images/og-image.jpg` (update `src/lib/metadata.ts`)
- [ ] Photography → `public/images/`
- [ ] Legal pages → Privacy & Terms URLs in `site.json`

## Contact form

The form posts to `/api/contact` with Zod validation. By default, submissions log to the server console (`CONTACT_FORM_PROVIDER=console`).

To connect a real provider (e.g. Resend):

1. Set env vars in `.env.local` (see `.env.example`)
2. Extend the switch in `src/app/api/contact/route.ts`

## SEO

- Per-page metadata via `buildPageMetadata()`
- JSON-LD structured data (Organization + Service)
- Auto-generated `/sitemap.xml` and `/robots.txt`
- Set `NEXT_PUBLIC_SITE_URL` in production

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Development server (Turbopack) |
| `npm run build` | Production build |
| `npm run start` | Serve production build |
| `npm run lint` | ESLint |

## Deploy

Works on Vercel, Netlify, or any Node.js host. Set `NEXT_PUBLIC_SITE_URL` to your production domain before deploying.
