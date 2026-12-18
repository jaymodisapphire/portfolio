# Jay Modi — Portfolio

Personal portfolio website built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Lucide Icons**, and **Resend** Server Actions — optimized for deployment on **Vercel**.

## Tech Stack

- **Framework:** Next.js (App Router) + TypeScript
- **Styling:** Tailwind CSS (`bg-slate-950` dark theme + `emerald-400` / `emerald-500` accents)
- **Typography:** `Inter` & `JetBrains Mono` via `next/font/google`
- **Animations:** `framer-motion`
- **Icons:** `lucide-react`
- **Contact Form:** Next.js Server Action (`src/app/actions.ts`) with `resend`

## Project Structure

- `src/data/portfolio.ts` — Centralized portfolio content (bio, skills, projects, timeline, social links)
- `src/app/layout.tsx` — Root layout, Google Fonts, SEO & OpenGraph metadata
- `src/app/page.tsx` — Main page assembling all sections
- `src/app/actions.ts` — `"use server"` contact form email action via Resend
- `src/components/` — Modular UI components (`Navbar`, `Hero`, `About`, `Projects`, `Skills`, `Experience`, `Contact`, `Footer`)
- `public/images/` — Portrait photo and project preview assets

## Run Locally

1. Install dependencies:
   ```bash
   npm install
   ```

2. Configure environment variables:
   ```bash
   cp .env.example .env.local
   ```
   Set `RESEND_API_KEY` in `.env.local` for live contact form delivery.

3. Start the development server:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

## Verify Production Build

```bash
npm run typecheck
npm run lint
npm run build
```

## Deploy to Vercel

1. Push this repository to GitHub.
2. Import the project in [Vercel](https://vercel.com/new).
3. Add `RESEND_API_KEY` (and optionally `CONTACT_FROM_EMAIL` / `CONTACT_TO_EMAIL`) under **Project Settings → Environment Variables**.
4. Deploy.
