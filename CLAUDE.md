# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start development server (http://localhost:3000)
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Tech Stack

- **Framework:** Next.js 16 with App Router
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS 4
- **Components:** shadcn/ui (in `components/ui/`)
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Forms:** React Hook Form + Zod validation
- **Backend:** Supabase (database, auth), Resend (emails)

## Project Structure

```
app/                    # Next.js App Router pages
├── api/                # API routes (contact, analyse, newsletter)
├── (legal)/            # Impressum, Datenschutz
└── [feature]/page.tsx  # Feature pages

components/
├── ui/                 # shadcn/ui base components
├── layout/             # Header, Footer, Navigation, MobileMenu
├── sections/           # Page sections (Hero, FAQ, ROI Calculator, etc.)
├── forms/              # ContactForm, AnalyseForm, NewsletterForm
└── shared/             # Reusable components (Logo, Badge, etc.)

lib/                    # Utilities (utils.ts with cn() helper)
hooks/                  # Custom React hooks
types/                  # TypeScript type definitions
docs/                   # Business documentation (Produkte, Preise, etc.)
```

## Code Conventions

- Functional components with TypeScript
- Named exports (except page components which use default exports)
- All props must be typed with interfaces
- German comments are acceptable
- English variable/function names
- Import paths use `@/` alias (maps to project root)

## Design Guidelines

- **Dark Mode First:** Default theme is dark (`html.dark` class set in layout)
- **Mobile First:** Design for mobile, then scale up
- **Animations:** Use Framer Motion for all animations
- Use `cn()` from `lib/utils.ts` for conditional class merging

## Important Requirements

- **DSGVO-konform:** No external trackers, German servers only
- **German content:** All user-facing text in German
- **Accessibility:** Include ARIA labels on interactive elements
- **Performance:** Target Lighthouse score > 90
- **Privacy:** Cookie consent required before any tracking

## Business Context

This is a lead-generation website for Maier Automations, a German AI automation agency offering:
- n8n Workflows (Standard ab €499, KI ab €899)
- KI-Agenten (Basic €1.990 - Custom €4.990+)

The main conversion funnel is the 6-step "Kostenlose Analyse" form at `/analyse`.

Detailed business docs are in `/docs/` folder (product catalog, pricing, sales playbook).