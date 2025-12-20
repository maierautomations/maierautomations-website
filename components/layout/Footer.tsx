import Link from "next/link"
import { Mail, Phone } from "lucide-react"
import { COMPANY, FOOTER_NAV } from "@/lib/constants"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-background">
      <div className="container mx-auto px-4 py-12 md:py-16">
        {/* Grid */}
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {/* Spalte 1: Logo + Tagline */}
          <div className="col-span-2 md:col-span-1">
            <Link
              href="/"
              className="text-xl font-bold tracking-tight text-foreground"
            >
              {COMPANY.name}
            </Link>
            <p className="mt-3 text-sm text-muted-foreground">
              {COMPANY.tagline}
            </p>
          </div>

          {/* Spalte 2: Navigation */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-foreground">
              Navigation
            </h3>
            <ul className="space-y-3">
              {FOOTER_NAV.services.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Spalte 3: Kontakt */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-foreground">
              Kontakt
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Mail className="h-4 w-4" />
                  {COMPANY.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${COMPANY.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Phone className="h-4 w-4" />
                  {COMPANY.phone}
                </a>
              </li>
            </ul>
          </div>

          {/* Spalte 4: Legal */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-foreground">
              Rechtliches
            </h3>
            <ul className="space-y-3">
              {FOOTER_NAV.legal.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 border-t border-border pt-8">
          <p className="text-center text-sm text-muted-foreground">
            © {currentYear} {COMPANY.name}. Alle Rechte vorbehalten.
          </p>
        </div>
      </div>
    </footer>
  )
}
