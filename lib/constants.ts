// Navigation Items
export const NAV_ITEMS = [
  { label: "Leistungen", href: "/leistungen" },
  { label: "Preise", href: "/preise" },
  { label: "Über uns", href: "/ueber-uns" },
  { label: "Kontakt", href: "/kontakt" },
] as const

// Footer Navigation
export const FOOTER_NAV = {
  services: [
    { label: "Leistungen", href: "/leistungen" },
    { label: "Workflows", href: "/workflows" },
    { label: "KI-Agenten", href: "/ki-agenten" },
    { label: "Preise", href: "/preise" },
  ],
  legal: [
    { label: "Impressum", href: "/impressum" },
    { label: "Datenschutz", href: "/datenschutz" },
  ],
} as const

// Company Info
export const COMPANY = {
  name: "Maier Automations",
  tagline: "KI-Automatisierung für deutsche KMUs",
  email: "kontakt@maier-automations.de",
  phone: "+49 123 456 789", // Placeholder
  address: {
    street: "Musterstraße 1",
    city: "80331 München",
    country: "Deutschland",
  },
} as const

// CTA
export const CTA = {
  primary: {
    label: "Kostenlose Analyse",
    href: "/analyse",
  },
} as const
