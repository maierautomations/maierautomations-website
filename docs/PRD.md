# Product Requirements Document (PRD)

# Maier Automations Website

**Version:** 1.0  
**Erstellt:** 19.12.2025  
**Autor:** Dominik Maier  
**Status:** In Development

---

## Inhaltsverzeichnis

1. [Executive Summary](#1-executive-summary)
2. [Business Context](#2-business-context)
3. [Zielgruppe & User Personas](#3-zielgruppe--user-personas)
4. [Tech Stack](#4-tech-stack)
5. [Projektstruktur](#5-projektstruktur)
6. [Seiten & Routing](#6-seiten--routing)
7. [Komponenten-Architektur](#7-komponenten-architektur)
8. [Design System](#8-design-system)
9. [Features & Funktionalitäten](#9-features--funktionalitäten)
10. [Database Schema](#10-database-schema)
11. [API Routes](#11-api-routes)
12. [SEO & Performance](#12-seo--performance)
13. [Rechtliches & DSGVO](#13-rechtliches--dsgvo)
14. [Referenz-Dokumentation](#14-referenz-dokumentation)
15. [Development Guidelines](#15-development-guidelines)
16. [Launch Checklist](#16-launch-checklist)

---

## 1. Executive Summary

### 1.1 Projektziel

Entwicklung einer high-converting, modernen Website für **Maier Automations** – eine deutsche AI-Automatisierungsagentur, die n8n Workflows und KI-Agenten für kleine und mittelständische Unternehmen (KMUs) entwickelt.

### 1.2 Kernziele

1. **Lead-Generierung:** Besucher zu qualifizierten Leads konvertieren über den "Kostenlose Analyse" Funnel
2. **Vertrauensaufbau:** Professionelles Auftreten, DSGVO-Konformität, transparente Preise
3. **Differenzierung:** Positionierung als deutsche, vertrauenswürdige Alternative zu internationalen Anbietern
4. **Conversion-Optimierung:** ROI-Calculator, klare CTAs, Social Proof

### 1.3 Erfolgsmetriken

| Metrik                            | Ziel    |
| --------------------------------- | ------- |
| Conversion Rate (Besucher → Lead) | > 3%    |
| Bounce Rate                       | < 40%   |
| Time on Page (Homepage)           | > 2 Min |
| Lighthouse Performance Score      | > 90    |
| Mobile Usability                  | 100%    |

---

## 2. Business Context

### 2.1 Über Maier Automations

**Name:** Maier Automations  
**Gründer:** Dominik Maier  
**Standort:** Deutschland  
**Markt:** Deutschland (primär), später DACH-Region

**Mission:** Wir helfen deutschen KMUs, zeitfressende manuelle Prozesse mit KI-Automatisierung zu eliminieren – DSGVO-konform, transparent und persönlich.

### 2.2 Angebotene Dienstleistungen

#### Workflows

| Produkt           | Preis   | Beschreibung                                       | Zeitersparnis |
| ----------------- | ------- | -------------------------------------------------- | ------------- |
| Standard-Workflow | ab €499 | Regelbasierte Automatisierung, verbindet 2-3 Tools | 3-5h/Woche    |
| KI-Workflow       | ab €899 | Workflow mit KI-Komponente (GPT, Claude)           | 5-10h/Woche   |

#### KI-Agenten

| Produkt        | Preis     | Beschreibung                               | Zeitersparnis |
| -------------- | --------- | ------------------------------------------ | ------------- |
| KI-Agent Basic | ab €1.990 | Eigenständiger Chat-Agent für eine Aufgabe | 10-15h/Woche  |
| KI-Agent Pro   | ab €2.490 | Agent mit System-Integrationen             | 15-25h/Woche  |
| RAG-Agent      | ab €2.990 | Agent mit Wissensdatenbank                 | 15-30h/Woche  |
| Custom Projekt | ab €4.990 | Individuelle Komplettlösung                | 30+h/Woche    |

#### Monatliche Betreuung

**Formel:** `MAX(Projektpreis × 12%, €149) + (€50 wenn Hostinger)`

**Enthalten:**

- Hosting auf deutschen Servern
- Tägliche Backups
- Updates & Sicherheits-Patches
- Monitoring & Fehler-Alerts
- E-Mail-Support (< 24h Antwort)
- Kleine Anpassungen

### 2.3 Unique Selling Points (USPs)

1. 🇩🇪 **DSGVO-konform:** Deutsche Server, EU-Unternehmen
2. 💰 **Transparente Preise:** "ab" Preise auf der Website, keine versteckten Kosten
3. 🤝 **Persönlicher Kontakt:** Direkter Ansprechpartner, kein Ticket-System
4. 🔓 **Kein Vendor Lock-in:** Open Source (n8n), monatlich kündbar
5. 📈 **ROI-Fokus:** Wir rechnen vor, wie viel der Kunde spart

### 2.4 Hosting-Optionen für Kunden

| Option                | Setup-Aufschlag | Monatlich                    | Beschreibung                           |
| --------------------- | --------------- | ---------------------------- | -------------------------------------- |
| n8n Cloud             | €0              | €0 (Kunde zahlt ~€30 an n8n) | Schneller Start, n8n macht Updates     |
| Hostinger Self-Hosted | +€300           | +€50                         | Volle Datenkontrolle, deutscher Server |

---

## 3. Zielgruppe & User Personas

### 3.1 Primäre Zielgruppe

- **Unternehmensgröße:** 5-200 Mitarbeiter (KMU)
- **Branchen:** E-Commerce, Agenturen, Dienstleister, Arztpraxen, Handwerk
- **Entscheider:** Geschäftsführer, Operations Manager, IT-Leiter
- **Region:** Deutschland

### 3.2 User Personas

#### Persona 1: "Der überarbeitete Geschäftsführer"

- **Name:** Thomas, 45
- **Rolle:** Geschäftsführer einer Marketing-Agentur (15 MA)
- **Pain Points:**
  - Team verbringt Stunden mit repetitiven Aufgaben
  - Hohe Personalkosten, schwer Leute zu finden
  - Will skalieren, aber Prozesse halten nicht mit
- **Goals:**
  - Zeit für strategische Arbeit gewinnen
  - Kosten senken ohne Qualitätsverlust
  - Wettbewerbsfähig bleiben
- **Verhalten auf der Website:**
  - Scannt Headlines, liest nicht alles
  - Will schnell verstehen: "Was kostet das? Was bringt mir das?"
  - Entscheidet basierend auf ROI

#### Persona 2: "Die technikaffine Projektmanagerin"

- **Name:** Sarah, 32
- **Rolle:** Head of Operations bei einem E-Commerce Unternehmen
- **Pain Points:**
  - Manuelle Bestellverarbeitung skaliert nicht
  - Zu viele Tools, die nicht miteinander sprechen
  - Support-Anfragen überfluten das Team
- **Goals:**
  - Prozesse automatisieren
  - Tools verbinden
  - Team entlasten
- **Verhalten auf der Website:**
  - Recherchiert gründlich
  - Will technische Details verstehen
  - Vergleicht mit Alternativen

#### Persona 3: "Der vorsichtige Praxisinhaber"

- **Name:** Dr. Michael, 52
- **Rolle:** Inhaber einer Zahnarztpraxis
- **Pain Points:**
  - Terminvergabe bindet MFA-Zeit
  - Patientenanfragen wiederholen sich
  - Sorge um Datenschutz
- **Goals:**
  - Personal entlasten
  - 24/7 Erreichbarkeit
  - DSGVO einhalten
- **Verhalten auf der Website:**
  - Sehr skeptisch gegenüber KI
  - Braucht viel Vertrauen
  - Achtet besonders auf DSGVO, Datenschutz

---

## 4. Tech Stack

### 4.1 Frontend

| Technologie   | Version | Verwendung             |
| ------------- | ------- | ---------------------- |
| Next.js       | 16.x    | Framework (App Router) |
| React         | 19.2.3  | UI Library             |
| TypeScript    | 5.x     | Type Safety            |
| Tailwind CSS  | 4.x     | Styling                |
| shadcn/ui     | Latest  | UI Components          |
| Framer Motion | 12.x    | Animationen            |
| Lucide Icons  | Latest  | Icon Library           |

### 4.2 Forms & Validation

| Technologie         | Verwendung            |
| ------------------- | --------------------- |
| React Hook Form     | Form State Management |
| Zod                 | Schema Validation     |
| @hookform/resolvers | Zod Integration       |

### 4.3 Backend & Database

| Technologie        | Verwendung              |
| ------------------ | ----------------------- |
| Supabase           | Database, Auth, Storage |
| Resend             | E-Mail Versand          |
| Next.js API Routes | Backend Endpoints       |

### 4.4 Styling Utilities

| Package                  | Verwendung          |
| ------------------------ | ------------------- |
| class-variance-authority | Component Variants  |
| clsx                     | Conditional Classes |
| tailwind-merge           | Class Merging       |

### 4.5 Deployment

| Service | Verwendung           |
| ------- | -------------------- |
| Vercel  | Hosting & Deployment |
| GitHub  | Version Control      |

---

## 5. Projektstruktur

```
maier-automations-website/
├── .next/                      # Next.js Build Output
├── app/                        # App Router
│   ├── layout.tsx              # Root Layout
│   ├── page.tsx                # Homepage
│   ├── globals.css             # Global Styles
│   ├── leistungen/
│   │   └── page.tsx            # Services Overview
│   ├── workflows/
│   │   └── page.tsx            # Workflows Detail
│   ├── ki-agenten/
│   │   └── page.tsx            # KI Agents Detail
│   ├── preise/
│   │   └── page.tsx            # Pricing Page
│   ├── ueber-uns/
│   │   └── page.tsx            # About Page
│   ├── kontakt/
│   │   └── page.tsx            # Contact Page
│   ├── analyse/
│   │   └── page.tsx            # 6-Step Funnel
│   ├── impressum/
│   │   └── page.tsx            # Legal Imprint
│   ├── datenschutz/
│   │   └── page.tsx            # Privacy Policy
│   └── api/
│       ├── contact/
│       │   └── route.ts        # Contact Form API
│       ├── analyse/
│       │   └── route.ts        # Analyse Funnel API
│       └── newsletter/
│           └── route.ts        # Newsletter API
├── components/
│   ├── ui/                     # shadcn/ui Components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   ├── form.tsx
│   │   ├── dialog.tsx
│   │   ├── sheet.tsx
│   │   └── ...
│   ├── layout/                 # Layout Components
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── Navigation.tsx
│   │   ├── MobileMenu.tsx
│   │   └── CookieBanner.tsx
│   ├── sections/               # Page Sections
│   │   ├── Hero.tsx
│   │   ├── PainPoints.tsx
│   │   ├── Services.tsx
│   │   ├── HowItWorks.tsx
│   │   ├── ROICalculator.tsx
│   │   ├── Pricing.tsx
│   │   ├── Testimonials.tsx
│   │   ├── FAQ.tsx
│   │   └── CTA.tsx
│   ├── forms/                  # Form Components
│   │   ├── ContactForm.tsx
│   │   ├── AnalyseForm.tsx
│   │   └── NewsletterForm.tsx
│   └── shared/                 # Shared Components
│       ├── Logo.tsx
│       ├── Badge.tsx
│       ├── SectionHeading.tsx
│       └── AnimatedCounter.tsx
├── lib/                        # Utilities & Config
│   ├── supabase.ts             # Supabase Client
│   ├── resend.ts               # Resend Client
│   ├── utils.ts                # Helper Functions
│   └── constants.ts            # App Constants
├── hooks/                      # Custom React Hooks
│   ├── useScrollPosition.ts
│   └── useMediaQuery.ts
├── types/                      # TypeScript Types
│   ├── index.ts
│   └── database.ts
├── docs/                       # Business Documentation
│   ├── 01-produkt-katalog.md
│   ├── 02-preisstruktur.md
│   ├── 03-sales-playbook.md
│   ├── 04-technische-details.md
│   └── 05-zielgruppen-usecases.md
├── public/                     # Static Assets
│   ├── images/
│   ├── icons/
│   └── fonts/
├── .env.local                  # Environment Variables
├── .cursorrules                # Cursor AI Rules
├── PRD.md                      # This Document
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## 6. Seiten & Routing

### 6.1 Seitenübersicht

| Route          | Seite          | Priorität | Beschreibung                            |
| -------------- | -------------- | --------- | --------------------------------------- |
| `/`            | Homepage       | P0        | Haupteinstieg, Hero, Services, ROI, CTA |
| `/analyse`     | Analyse Funnel | P0        | 6-Schritte Lead-Formular                |
| `/leistungen`  | Services       | P1        | Übersicht aller Dienstleistungen        |
| `/workflows`   | Workflows      | P1        | Detail: Standard & KI-Workflows         |
| `/ki-agenten`  | KI-Agenten     | P1        | Detail: Basic, Pro, RAG Agents          |
| `/preise`      | Preise         | P1        | Transparente Preisübersicht             |
| `/kontakt`     | Kontakt        | P1        | Kontaktformular                         |
| `/ueber-uns`   | Über uns       | P2        | Über Maier Automations                  |
| `/impressum`   | Impressum      | P0        | Rechtlich erforderlich                  |
| `/datenschutz` | Datenschutz    | P0        | DSGVO erforderlich                      |

### 6.2 Homepage Sections (In Reihenfolge)

```
1. Header/Navigation (sticky)
2. Hero Section
   - Headline + Subline
   - Primary CTA: "Kostenlose Analyse starten"
   - Secondary CTA: "Leistungen ansehen"
   - Trust Badges (DSGVO, Deutsche Server, Monatlich kündbar)

3. Pain Points Section
   - 3-4 typische Probleme der Zielgruppe
   - Emotional ansprechen

4. Lösung Section
   - Was wir bieten (kurz)
   - 3-4 Benefit Cards

5. How It Works Section
   - 3-Schritte Prozess
   - Step 1: Kostenlose Analyse
   - Step 2: Individuelle Lösung
   - Step 3: Automatisierung live

6. Services Overview Section
   - Workflows Card
   - KI-Agenten Card
   - Links zu Detail-Seiten

7. ROI Calculator Section (Interactive)
   - Input: Stunden pro Woche
   - Input: Stundensatz
   - Output: Jährliche Kosten
   - Output: Ersparnis mit Automatisierung
   - CTA: "Lass uns das ändern"

8. Pricing Preview Section
   - "Ab" Preise zeigen
   - Link zu vollständiger Preisseite

9. Testimonials Section
   - 2-3 Kundenstimmen (wenn vorhanden)
   - Alternativ: Vorteile/Benefits

10. FAQ Section
    - 5-7 häufige Fragen
    - Accordion Format

11. Final CTA Section
    - Starker Abschluss
    - "Kostenlose Analyse starten"

12. Footer
    - Navigation Links
    - Kontaktdaten
    - Social Links
    - Legal Links
```

### 6.3 Analyse Funnel (6 Steps)

Der wichtigste Conversion-Flow der Website.

```
Step 1: Kontaktdaten (erforderlich)
├── Name*
├── E-Mail*
├── Telefon (optional)
└── Unternehmen (optional)

Step 2: Branche
├── Branche (Dropdown)
│   - E-Commerce
│   - Agentur
│   - Dienstleister
│   - Gesundheitswesen
│   - Handwerk
│   - Sonstiges
└── Unternehmensgröße (Radio)
    - 1-5 Mitarbeiter
    - 6-20 Mitarbeiter
    - 21-50 Mitarbeiter
    - 51-200 Mitarbeiter
    - 200+ Mitarbeiter

Step 3: Der Prozess
├── Welchen Prozess möchtest du automatisieren? (Textarea)*
└── Wie viele Stunden pro Woche verbringt ihr damit? (Slider/Number)*

Step 4: Aktuelle Tools
└── Welche Tools nutzt ihr bereits? (Multi-Select Checkboxes)
    - CRM (HubSpot, Salesforce, Pipedrive, etc.)
    - E-Mail (Gmail, Outlook, etc.)
    - Projektmanagement (Asana, Monday, Trello, etc.)
    - Buchhaltung (DATEV, Lexoffice, etc.)
    - Shop-System (Shopify, WooCommerce, etc.)
    - Sonstiges (Freitext)

Step 5: Ziele & Timeline
├── Was erhoffst du dir von der Automatisierung? (Textarea)
└── Wann möchtest du starten? (Radio)
    - Sofort / Diese Woche
    - In den nächsten 2-4 Wochen
    - In 1-3 Monaten
    - Nur informieren, kein konkreter Plan

Step 6: Budget (optional)
├── Hast du ein ungefähres Budget im Kopf? (Radio)
│   - Unter €1.000
│   - €1.000 - €3.000
│   - €3.000 - €5.000
│   - €5.000 - €10.000
│   - Über €10.000
│   - Weiß ich noch nicht
└── Zusätzliche Anmerkungen (Textarea, optional)

→ Submit → Danke-Seite mit nächsten Schritten
```

**UX-Anforderungen für Funnel:**

- Progress Bar oben (Step X von 6)
- Zurück-Button ab Step 2
- Validierung pro Step
- Smooth Transitions zwischen Steps
- Mobile-optimiert
- Daten werden nach jedem Step zwischengespeichert

---

## 7. Komponenten-Architektur

### 7.1 Layout Components

#### Header.tsx

```typescript
interface HeaderProps {
  transparent?: boolean; // Für Hero-Overlay
}

// Features:
// - Logo links
// - Navigation mittig oder rechts
// - CTA Button "Kostenlose Analyse"
// - Mobile: Hamburger Menu
// - Sticky on scroll
// - Backdrop blur when scrolled
```

#### Footer.tsx

```typescript
// Sections:
// - Logo + Tagline
// - Navigation Links (Services, Preise, Kontakt)
// - Legal Links (Impressum, Datenschutz)
// - Kontaktdaten (E-Mail, Telefon)
// - Copyright
```

#### MobileMenu.tsx

```typescript
// Features:
// - Sheet/Drawer von rechts
// - Volle Navigation
// - CTA prominent
// - Smooth open/close Animation
```

### 7.2 Section Components

#### Hero.tsx

```typescript
interface HeroProps {
  headline: string;
  subline: string;
  primaryCTA: { text: string; href: string };
  secondaryCTA?: { text: string; href: string };
  trustBadges?: string[];
}

// Features:
// - Gradient Background
// - Animated entrance (Framer Motion)
// - Optional: Animated visual/illustration
// - Responsive text sizing
```

#### ROICalculator.tsx

```typescript
interface ROICalculatorProps {
  className?: string;
}

// State:
// - hoursPerWeek: number (Slider 1-40)
// - hourlyRate: number (Slider 20-100)

// Calculations:
// - yearlyManualCost = hoursPerWeek * hourlyRate * 52
// - automationCost = 1990 + (239 * 12) // Beispiel: KI-Agent Basic
// - yearlySavings = yearlyManualCost - automationCost
// - roi = (yearlySavings / automationCost) * 100

// Features:
// - Live-Berechnung bei Slider-Änderung
// - Animated Counter für Zahlen
// - Highlight der Ersparnis
// - CTA zum Funnel
```

#### FAQ.tsx

```typescript
interface FAQItem {
  question: string;
  answer: string;
}

interface FAQProps {
  items: FAQItem[];
}

// Features:
// - Accordion mit smooth Animation
// - Schema.org Markup für SEO
// - Ein Item kann offen sein
```

### 7.3 Form Components

#### ContactForm.tsx

```typescript
interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  message: string;
}

// Features:
// - Validation mit Zod
// - Loading State
// - Success/Error Messages
// - Honeypot für Spam
```

#### AnalyseForm.tsx

```typescript
interface AnalyseFormData {
  // Step 1
  name: string;
  email: string;
  phone?: string;
  company?: string;

  // Step 2
  industry: string;
  companySize: string;

  // Step 3
  processDescription: string;
  hoursPerWeek: number;

  // Step 4
  currentTools: string[];

  // Step 5
  goals: string;
  timeline: string;

  // Step 6
  budgetRange?: string;
  notes?: string;
}

// Features:
// - Multi-Step Form
// - Progress indicator
// - Step validation
// - Back/Next navigation
// - Data persistence between steps
// - Final submission to API
```

### 7.4 Shared Components

#### SectionHeading.tsx

```typescript
interface SectionHeadingProps {
  badge?: string; // Optional badge above headline
  headline: string;
  subline?: string;
  centered?: boolean;
}
```

#### AnimatedCounter.tsx

```typescript
interface AnimatedCounterProps {
  value: number;
  prefix?: string; // e.g., "€"
  suffix?: string; // e.g., "/Jahr"
  duration?: number; // Animation duration in ms
}

// Features:
// - Smooth count-up animation
// - Triggered when in viewport
// - Number formatting (1000 → 1.000)
```

---

## 8. Design System

### 8.1 Farben

Das Design ist **Dark Mode First** für ein modernes AI/Tech-Gefühl.

```css
/* Primary: Indigo - Vertrauenswürdig, Tech */
--primary: oklch(0.585 0.233 264);

/* Accent: Cyan - Innovation, AI */
--accent: oklch(0.75 0.15 195);

/* Background: Dark Navy - Premium */
--background: oklch(0.13 0.028 265);

/* Foreground: Almost White */
--foreground: oklch(0.985 0.002 247);

/* Muted: Für sekundären Text */
--muted-foreground: oklch(0.65 0.03 260);
```

### 8.2 Typography

```css
/* Headings */
--font-heading: "Geist Sans", system-ui, sans-serif;

/* Body */
--font-body: "Geist Sans", system-ui, sans-serif;

/* Code/Mono */
--font-mono: "Geist Mono", monospace;

/* Sizes */
--text-hero: clamp(2.5rem, 5vw, 4.5rem);
--text-h1: clamp(2rem, 4vw, 3rem);
--text-h2: clamp(1.5rem, 3vw, 2.25rem);
--text-h3: clamp(1.25rem, 2.5vw, 1.5rem);
--text-body: 1rem;
--text-small: 0.875rem;
```

### 8.3 Spacing

Basierend auf 4px Grid:

- `xs`: 4px
- `sm`: 8px
- `md`: 16px
- `lg`: 24px
- `xl`: 32px
- `2xl`: 48px
- `3xl`: 64px
- `4xl`: 96px

### 8.4 Border Radius

```css
--radius: 0.625rem; /* 10px - Default */
--radius-sm: 0.375rem; /* 6px */
--radius-lg: 0.875rem; /* 14px */
--radius-full: 9999px; /* Pill shape */
```

### 8.5 Shadows

```css
/* Subtle elevation */
--shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);

/* Card shadow */
--shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1);

/* Modal/Popup shadow */
--shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1);

/* Glow effect for CTAs */
--shadow-glow: 0 0 20px rgba(99, 102, 241, 0.3);
```

### 8.6 Animationen

```typescript
// Framer Motion Variants

// Fade In Up (für Sections)
const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

// Stagger Children (für Listen)
const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

// Scale on Hover (für Cards)
const scaleOnHover = {
  whileHover: { scale: 1.02 },
  transition: { type: "spring", stiffness: 300 },
};
```

### 8.7 Breakpoints

```css
/* Mobile First */
sm: 640px
md: 768px
lg: 1024px
xl: 1280px
2xl: 1536px
```

---

## 9. Features & Funktionalitäten

### 9.1 Core Features (P0 - Must Have)

#### F1: Responsive Navigation

- Desktop: Horizontal Navigation mit CTA
- Mobile: Hamburger Menu mit Sheet
- Sticky on scroll mit Backdrop Blur
- Active State für aktuelle Seite

#### F2: Hero Section mit Animation

- Animated Text Entrance
- Gradient Background
- Trust Badges
- Dual CTA (Primary + Secondary)

#### F3: ROI Calculator

- Interactive Sliders
- Live Berechnung
- Animated Numbers
- Conversion-optimierter CTA

#### F4: 6-Step Analyse Funnel

- Multi-Step Form
- Progress Indicator
- Field Validation
- Data Submission to Supabase
- E-Mail Notification via Resend
- Success Page mit Next Steps

#### F5: Kontaktformular

- Simple Form (Name, E-Mail, Nachricht)
- Validation
- Spam Protection (Honeypot)
- E-Mail Notification

#### F6: DSGVO Compliance

- Cookie Banner
- Datenschutzerklärung
- Impressum
- Keine externen Tracker ohne Consent

### 9.2 Enhanced Features (P1 - Should Have)

#### F7: Pricing Section

- Vergleichstabelle
- "Ab" Preise
- Hosting-Optionen Toggle
- FAQ zu Preisen

#### F8: Service Detail Pages

- Ausführliche Beschreibungen
- Use Cases
- Beispiel-Prozesse
- CTA zu Analyse

#### F9: FAQ Accordion

- Smooth Animations
- SEO-optimiert (Schema.org)
- Kategorisiert

#### F10: Testimonials

- Karussell oder Grid
- Foto, Name, Unternehmen
- Quote

### 9.3 Nice-to-Have Features (P2)

#### F11: Blog

- MDX-basierte Artikel
- SEO-optimiert
- Kategorien

#### F12: Case Studies

- Detaillierte Erfolgsgeschichten
- Vorher/Nachher
- ROI-Zahlen

#### F13: Newsletter

- E-Mail Signup
- Double Opt-In
- Welcome E-Mail

#### F14: Chat Widget

- Integration mit eigenem AI-Agent
- "Frag unseren Bot"

---

## 10. Database Schema

### 10.1 Supabase Tables

#### analyse_leads

Speichert alle Leads aus dem Analyse-Funnel.

```sql
CREATE TABLE analyse_leads (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

  -- Step 1: Kontakt
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  company TEXT,

  -- Step 2: Branche
  industry TEXT,
  company_size TEXT,

  -- Step 3: Prozess
  process_description TEXT,
  hours_per_week INTEGER,

  -- Step 4: Tools
  current_tools TEXT[], -- Array of tool names

  -- Step 5: Ziele
  goals TEXT,
  timeline TEXT,

  -- Step 6: Budget
  budget_range TEXT,
  notes TEXT,

  -- Meta
  source TEXT DEFAULT 'website',
  utm_source TEXT,
  utm_medium TEXT,
  utm_campaign TEXT,
  status TEXT DEFAULT 'new', -- new, contacted, qualified, converted, lost
  assigned_to TEXT,
  internal_notes TEXT
);

-- Indexes
CREATE INDEX idx_analyse_leads_email ON analyse_leads(email);
CREATE INDEX idx_analyse_leads_status ON analyse_leads(status);
CREATE INDEX idx_analyse_leads_created_at ON analyse_leads(created_at DESC);
```

#### contact_requests

Speichert Kontaktanfragen.

```sql
CREATE TABLE contact_requests (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  message TEXT NOT NULL,

  -- Meta
  page_source TEXT, -- Von welcher Seite kam die Anfrage
  status TEXT DEFAULT 'new', -- new, replied, closed
  internal_notes TEXT
);

-- Index
CREATE INDEX idx_contact_requests_created_at ON contact_requests(created_at DESC);
```

#### newsletter_subscribers (Optional)

```sql
CREATE TABLE newsletter_subscribers (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

  email TEXT UNIQUE NOT NULL,
  confirmed BOOLEAN DEFAULT FALSE,
  confirmed_at TIMESTAMP WITH TIME ZONE,

  -- Meta
  source TEXT DEFAULT 'website',
  unsubscribed BOOLEAN DEFAULT FALSE,
  unsubscribed_at TIMESTAMP WITH TIME ZONE
);

-- Index
CREATE INDEX idx_newsletter_email ON newsletter_subscribers(email);
```

### 10.2 Row Level Security

```sql
-- Nur Insert erlauben für anonyme User (Website-Formulare)
ALTER TABLE analyse_leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE newsletter_subscribers ENABLE ROW LEVEL SECURITY;

-- Public Insert Policy
CREATE POLICY "Allow public insert" ON analyse_leads
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow public insert" ON contact_requests
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow public insert" ON newsletter_subscribers
  FOR INSERT WITH CHECK (true);

-- Später: Admin-Policies für Lesen/Updaten
```

---

## 11. API Routes

### 11.1 POST /api/contact

Verarbeitet Kontaktformular-Submissions.

```typescript
// app/api/contact/route.ts

interface ContactRequest {
  name: string;
  email: string;
  phone?: string;
  message: string;
  pageSource?: string;
}

interface ContactResponse {
  success: boolean;
  message?: string;
  error?: string;
}

// Flow:
// 1. Validate input with Zod
// 2. Check honeypot field
// 3. Insert into Supabase
// 4. Send notification email via Resend
// 5. Send confirmation email to user
// 6. Return success/error
```

### 11.2 POST /api/analyse

Verarbeitet Analyse-Funnel Submissions.

```typescript
// app/api/analyse/route.ts

interface AnalyseRequest {
  // All form fields from 6 steps
  name: string;
  email: string;
  phone?: string;
  company?: string;
  industry?: string;
  companySize?: string;
  processDescription?: string;
  hoursPerWeek?: number;
  currentTools?: string[];
  goals?: string;
  timeline?: string;
  budgetRange?: string;
  notes?: string;

  // UTM Parameters
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
}

// Flow:
// 1. Validate input with Zod
// 2. Insert into Supabase
// 3. Send notification email (detailed) via Resend
// 4. Send confirmation email to user
// 5. Return success with next steps
```

### 11.3 POST /api/newsletter (Optional)

```typescript
// app/api/newsletter/route.ts

interface NewsletterRequest {
  email: string;
}

// Flow:
// 1. Validate email
// 2. Check if already subscribed
// 3. Insert into Supabase
// 4. Send Double Opt-In email
// 5. Return success
```

---

## 12. SEO & Performance

### 12.1 SEO Requirements

#### Meta Tags (per Page)

```typescript
// app/layout.tsx or per page
export const metadata: Metadata = {
  title: "Maier Automations | KI-Automatisierung für deutsche KMUs",
  description:
    "Wir automatisieren zeitfressende Prozesse mit n8n Workflows und KI-Agenten. 100% DSGVO-konform, transparente Preise, deutsche Server.",
  keywords: [
    "KI-Automatisierung",
    "n8n",
    "Workflows",
    "KI-Agent",
    "DSGVO",
    "Deutschland",
  ],
  authors: [{ name: "Dominik Maier" }],
  openGraph: {
    type: "website",
    locale: "de_DE",
    url: "https://maier-automations.de",
    siteName: "Maier Automations",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
  },
};
```

#### Structured Data

```typescript
// Schema.org markup for:
// - Organization
// - LocalBusiness
// - Service
// - FAQPage
// - BreadcrumbList
```

#### Technical SEO

- [ ] Sitemap.xml (auto-generated)
- [ ] Robots.txt
- [ ] Canonical URLs
- [ ] Hreflang (de-DE)
- [ ] 404 Page
- [ ] Redirects for old URLs (if applicable)

### 12.2 Performance Requirements

| Metric                    | Target |
| ------------------------- | ------ |
| Lighthouse Performance    | > 90   |
| Lighthouse Accessibility  | > 90   |
| Lighthouse Best Practices | > 90   |
| Lighthouse SEO            | > 90   |
| First Contentful Paint    | < 1.8s |
| Largest Contentful Paint  | < 2.5s |
| Cumulative Layout Shift   | < 0.1  |
| Time to Interactive       | < 3.8s |

#### Optimierungen

- Image Optimization (next/image)
- Font Optimization (next/font)
- Code Splitting (automatic with App Router)
- Static Generation where possible
- Edge Runtime for API Routes
- Lazy Loading for below-fold content

---

## 13. Rechtliches & DSGVO

### 13.1 Erforderliche Seiten

#### Impressum (/impressum)

Pflichtangaben nach § 5 TMG:

- Vollständiger Name
- Anschrift
- Kontaktdaten (E-Mail, Telefon)
- Berufsbezeichnung (falls relevant)
- Umsatzsteuer-ID (wenn vorhanden)
- Verantwortlich für Inhalte nach § 55 Abs. 2 RStV

#### Datenschutzerklärung (/datenschutz)

- Verantwortlicher
- Erhobene Daten
- Zweck der Verarbeitung
- Rechtsgrundlage
- Speicherdauer
- Drittanbieter (Supabase, Resend, Vercel)
- Betroffenenrechte
- Widerrufsrecht

### 13.2 Cookie Banner

```typescript
// Kategorien:
// - Notwendig (immer aktiv)
// - Analyse (optional) - z.B. Vercel Analytics
// - Marketing (optional) - falls später Ads

// Anforderungen:
// - Opt-In vor Tracking
// - Keine Pre-Checked Boxes
// - Ablehnen genauso einfach wie Akzeptieren
// - Speicherung der Entscheidung
// - Link zur Datenschutzerklärung
```

### 13.3 Formular-Compliance

- Checkbox für Datenschutz-Einwilligung (mit Link)
- Kein Newsletter ohne Double Opt-In
- AVV-Hinweis bei Auftragsverarbeitung

---

## 14. Referenz-Dokumentation

### 14.1 Business Dokumentation

Im `/docs` Ordner befinden sich die folgenden Dokumente, die als Referenz für Inhalte und Kontext dienen:

| Datei                        | Inhalt                                                      | Verwendung                           |
| ---------------------------- | ----------------------------------------------------------- | ------------------------------------ |
| `01-produkt-katalog.md`      | Alle Produkte mit Beschreibungen, Preisen, Zeitersparnissen | Service-Seiten, Pricing              |
| `02-preisstruktur.md`        | Komplette Preislogik, Formeln, Beispiele, Margen            | Pricing Page, ROI Calculator         |
| `03-sales-playbook.md`       | Discovery-Fragen, Einwandbehandlung, E-Mail-Vorlagen        | Formulierung von CTAs, FAQ           |
| `04-technische-details.md`   | Tech Stack, Server-Setup, Wartung                           | Über uns, technische FAQ             |
| `05-zielgruppen-usecases.md` | Personas, Branchen, Use Cases                               | Service-Beschreibungen, Testimonials |

### 14.2 Verwendung in der Entwicklung

Diese Dokumente sollten als Kontext verwendet werden für:

- **Copywriting:** Texte aus Sales-Playbook adaptieren
- **Pricing:** Exakte Preise aus Preisstruktur übernehmen
- **Features:** Use Cases aus Zielgruppen-Dokument
- **FAQ:** Fragen aus Sales-Playbook (Einwandbehandlung)

---

## 15. Development Guidelines

### 15.1 Code Style

```typescript
// TypeScript
- Strict mode enabled
- No any types (use unknown if necessary)
- Explicit return types for functions
- Interface over Type for objects

// React
- Functional components only
- Named exports (except pages)
- Props interface above component
- Destructure props

// Naming
- Components: PascalCase (Hero.tsx)
- Utilities: camelCase (formatCurrency.ts)
- Constants: SCREAMING_SNAKE_CASE
- CSS Classes: kebab-case

// Files
- One component per file
- Index files for re-exports
- Colocation of related files
```

### 15.2 Component Template

```typescript
// components/sections/ExampleSection.tsx

"use client"; // Only if needed (useState, useEffect, etc.)

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/shared/SectionHeading";

interface ExampleSectionProps {
  title: string;
  description?: string;
  className?: string;
}

export function ExampleSection({
  title,
  description,
  className,
}: ExampleSectionProps) {
  return (
    <section className={cn("py-20", className)}>
      <div className="container mx-auto px-4">
        <SectionHeading headline={title} subline={description} centered />
        {/* Content */}
      </div>
    </section>
  );
}
```

### 15.3 Git Workflow

```bash
# Branch Naming
feature/hero-section
feature/analyse-funnel
fix/mobile-navigation
refactor/contact-form

# Commit Messages (German OK)
feat: Hero Section mit Animation hinzugefügt
fix: Mobile Menu schließt nicht
style: Spacing in Footer angepasst
refactor: ROI Calculator in eigene Komponente
docs: README aktualisiert
```

### 15.4 Environment Variables

```env
# .env.local

# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=xxx
SUPABASE_SERVICE_ROLE_KEY=xxx # Server-side only

# Resend
RESEND_API_KEY=re_xxx

# Site
NEXT_PUBLIC_SITE_URL=https://maier-automations.de

# Optional: Analytics
NEXT_PUBLIC_VERCEL_ANALYTICS_ID=xxx
```

---

## 16. Launch Checklist

### 16.1 Pre-Launch

#### Content

- [ ] Alle Texte finalisiert und Korrektur gelesen
- [ ] Alle Bilder optimiert und mit Alt-Text
- [ ] Kontaktdaten korrekt
- [ ] Preise aktuell

#### Funktionalität

- [ ] Alle Links funktionieren
- [ ] Formulare senden Daten korrekt
- [ ] E-Mails werden zugestellt
- [ ] Mobile Navigation funktioniert
- [ ] ROI Calculator berechnet korrekt

#### Design

- [ ] Responsive auf allen Breakpoints
- [ ] Dark Mode konsistent
- [ ] Keine Layout-Shifts
- [ ] Animationen smooth

#### SEO

- [ ] Meta Tags auf allen Seiten
- [ ] OG Images generiert
- [ ] Sitemap.xml vorhanden
- [ ] Robots.txt korrekt

#### Legal

- [ ] Impressum vollständig
- [ ] Datenschutzerklärung aktuell
- [ ] Cookie Banner funktioniert
- [ ] Formular-Checkboxen vorhanden

#### Performance

- [ ] Lighthouse Score > 90
- [ ] Bilder lazy-loaded
- [ ] Fonts optimiert

#### Security

- [ ] Environment Variables nicht exposed
- [ ] API Routes validieren Input
- [ ] CORS korrekt konfiguriert

### 16.2 Launch

- [ ] DNS auf Vercel zeigen
- [ ] SSL aktiv
- [ ] Analytics aktiviert
- [ ] Backups konfiguriert

### 16.3 Post-Launch

- [ ] Google Search Console einrichten
- [ ] Sitemap einreichen
- [ ] Test-Submission durch Funnel
- [ ] Mobile Test auf echten Geräten
- [ ] Social Sharing testen

---

## Changelog

| Version | Datum      | Änderungen           |
| ------- | ---------- | -------------------- |
| 1.0     | 19.12.2025 | Initial PRD erstellt |

---

## Kontakt

**Projekt Owner:** Dominik Maier  
**E-Mail:** dominik@maier-automations.de

---

_Dieses PRD ist ein lebendes Dokument und wird bei Bedarf aktualisiert._
