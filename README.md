# My Bae — website

Marketing/landing site for the My Bae app (BAE Media LLC), plus the legal pages.

- Next.js (App Router, TypeScript) + Tailwind CSS v4, static export (`output: 'export'`).
- `npm run dev` — local dev server
- `npm run build` — writes the static site to `out/` (deployable to Vercel or any static host)

## Content

- Landing page: `app/page.tsx`, components in `components/` (the hero showcase is drawn on a fixed 680×700 stage that scales per breakpoint — see `.stage-wrap` in `app/globals.css`).
- Legal pages: Markdown in `content/legal/*.md`, rendered at build time to `/terms`, `/privacy`, `/complaints`, `/underage`. Edit the Markdown to change the text.
- Images: `public/images/` (logo derived from the app's `assets/images/brand/my-bae-logo.png`; Kenji from the app's assets).

Live at https://mybae.si — Vercel deploys every push to `main`.
