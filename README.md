# Accredian Enterprise — Landing Page Clone

A partial clone of the [Accredian Enterprise](https://enterprise.accredian.com/) landing page, built for an internship assignment. The project focuses on clean code structure, reusable components, and intentional UI design — not pixel-perfect reproduction.

## Live Demo

> Deployed on Vercel: _[add link after deployment]_

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Fonts | Geist (via `next/font`) |
| Deployment | Vercel |

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout: HTML, fonts, metadata
│   ├── page.tsx            # Main page — composes all sections
│   ├── globals.css         # Tailwind base + custom utilities
│   └── api/
│       └── leads/
│           └── route.ts    # POST/GET API route for lead capture
├── components/
│   ├── Navbar.tsx          # Sticky, responsive navigation
│   ├── Footer.tsx          # Footer with links, CTA, legal
│   └── sections/
│       ├── HeroSection.tsx        # Headline + stats
│       ├── LogoStrip.tsx          # Scrolling partner logos
│       ├── SolutionsSection.tsx   # Problem/solution grid
│       ├── ProgramsSection.tsx    # Tabbed program catalog
│       ├── OutcomesSection.tsx    # Impact metrics + how it works
│       ├── TestimonialsSection.tsx# Quotes with selector
│       ├── AboutSection.tsx       # Company credibility
│       └── ContactSection.tsx     # Lead capture form
├── tailwind.config.ts      # Design tokens (colors, fonts, spacing)
├── tsconfig.json
└── next.config.mjs
```

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000
```

## Production Build

```bash
npm run build
npm start
```

## Deploying to Vercel

1. Push to a GitHub repo
2. Import the repo at vercel.com/new
3. No environment variables required for basic setup
4. Click Deploy

## Lead Capture API

`POST /api/leads` accepts:

```json
{
  "name": "Priya Sharma",
  "email": "priya@company.com",
  "company": "Acme Corp",
  "teamSize": "51–200",
  "need": "AI & Machine Learning",
  "message": "Optional additional context"
}
```

Leads are currently stored in-memory (resets on server restart). To persist, swap the in-memory array in `app/api/leads/route.ts` for a database call (Supabase, MongoDB, or Prisma).

`GET /api/leads` returns all captured leads (for development review only — secure this endpoint in production).

---

## AI Usage

This project was built with assistance from **Claude (Anthropic)**. Here's a transparent breakdown:

### Where Claude helped

- **Architecture planning**: Proposed the folder structure, component hierarchy, and section order
- **All component code**: Generated TypeScript/JSX for every section component with props, accessibility attributes, and styling
- **Tailwind config**: Defined the design token system (color palette, shadows, font scale, keyframes)
- **API route**: Wrote the `/api/leads` route with server-side validation
- **README structure**: Drafted this file

### What I reviewed and modified manually

- Verified component props and TypeScript types for correctness
- Adjusted color values and spacing to better match the reference site's mood
- Reviewed accessibility attributes (`aria-label`, `role`, `aria-selected`, etc.)
- Reorganised section order based on the actual reference site's information architecture
- Added/removed content items in testimonials and programs based on what felt realistic
- Tested form validation logic and fixed edge cases

### AI tools used

- Claude (Anthropic) — primary code generation and architecture

---

## Design Decisions & Improvements Over Reference Site

1. **Tabbed program catalog** — The reference site shows programs in a flat scrolling list. A tabbed interface with category filters makes discovery faster for buyers who know their domain.

2. **Problem/solution grid** — Instead of a generic icon grid for "why us", the site uses a side-by-side problem (strikethrough) / solution layout that makes the value proposition immediately scannable.

3. **Testimonials with selector** — The reference site uses a carousel. A static selector panel is faster to interact with and avoids auto-scroll accessibility issues.

4. **Dark Outcomes section** — Placing the metrics section on a dark background creates a natural visual break and adds gravitas to the numbers.

5. **Type-only logo strip** — Uses text word-marks instead of images to avoid CDN dependencies and ensure fast load times.

---

## What I'd add with more time

- [ ] Intersection Observer for scroll-triggered fade-in animations per section
- [ ] Framer Motion for page load and section transitions
- [ ] Actual image assets for logos (with `next/image` optimisation)
- [ ] A proper database backend for leads (Supabase + Prisma)
- [ ] Admin dashboard at `/admin/leads` to review submissions
- [ ] Email notification via Resend or SendGrid on new lead submission
- [ ] More program detail pages at `/programs/[slug]`
- [ ] A/B testing setup for CTA copy variants
- [ ] Lighthouse CI to enforce performance and accessibility scores
