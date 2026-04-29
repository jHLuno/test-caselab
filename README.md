# Case Lab Diagnostics — Site

Marketing site for **Case Lab Diagnostics** (Almaty, Kazakhstan). Next.js + Tailwind + TypeScript.

Tagline: **Diagnose. Decide. Grow.**
Pitch: Applied marketing for owners and CMOs. A two-hour business diagnostic, a working brief, and an expert network on call.

## Stack
- Next.js 16 (App Router) + Turbopack
- Tailwind CSS v4
- TypeScript
- npm

## Run locally
```bash
npm install
npm run dev
# → http://localhost:3000
```

## Build
```bash
npm run build
npm start
```

## Deploy (Vercel)
1. Go to <https://vercel.com/new>
2. Import the GitHub repo
3. Accept defaults (framework auto-detected as Next.js)
4. Click **Deploy**

Vercel auto-deploys on every push to the connected branch.

## Sections
Edit any of the components in `components/`:
- `Nav.tsx` · `Hero.tsx` · `KeyBenefits.tsx`
- `ProductionCarousel.tsx` (engagement steps)
- `Testimonials.tsx` · `VideoSection.tsx`
- `BusinessModel.tsx` · `ComparisonTable.tsx`
- `Solutions.tsx` (services) · `Industries.tsx` (sectors)
- `Mission.tsx` · `TechFeatures.tsx`
- `CTACards.tsx` · `Footer.tsx`

Page composition is in `app/page.tsx`.
