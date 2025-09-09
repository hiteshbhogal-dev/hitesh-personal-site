# Hitesh Personal Site (Jeton‑style, Emerald & Navy)

Next.js + Tailwind, with Framer Motion & lucide-react. Dark/Light toggle with Emerald accents.

## Quick Start (Local)
1) Install Node 18+.
2) In this folder, run:
   ```bash
   npm install
   npm run dev
   ```
   Then open http://localhost:3000

## Deploy (Vercel — easiest)
- Create a new project on https://vercel.com and import this folder (or push to GitHub and import).
- Build settings: defaults are fine (`npm run build`).
- Environment vars: none required.

## Customize
- Replace `public/images/hitesh-portrait.jpg` with your photo.
- Replace `public/logos/*.svg` with real brand logos.
- Update the `experiences`, `stats`, `awards`, `skills`, and `articles` arrays in `app/page.tsx`.
- Wire the contact form to a provider (Formspree/Resend) if needed.

## Notes
- Design inspired by Jeton; palette set to Emerald & Navy.
- Motion respects reduced-motion settings; hero animates on mount; sections reveal on scroll.
