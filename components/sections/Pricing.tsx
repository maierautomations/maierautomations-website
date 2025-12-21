"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight, Shield, CreditCard, Calendar } from "lucide-react"
import { cn } from "@/lib/utils"
import { SectionHeading } from "@/components/shared/SectionHeading"
import { PricingCard } from "@/components/shared/PricingCard"
import { Button } from "@/components/ui/button"

interface PricingProps {
  className?: string
}

const pricingTiers = [
  {
    name: "Standard Workflow",
    price: "€499",
    description: "Regelbasierte Automatisierung für einfache Prozesse",
    features: [
      "Verbindet 2-3 Tools",
      "Regelbasierte Logik",
      "3-5h Zeitersparnis/Woche",
      "Unbegrenzte Ausführungen",
      "E-Mail Support",
    ],
    cta: "Workflow anfragen",
    href: "/analyse",
    highlighted: false,
  },
  {
    name: "KI Workflow",
    price: "€899",
    description: "Workflow mit KI-Komponente für komplexe Entscheidungen",
    features: [
      "Alles aus Standard",
      "GPT/Claude Integration",
      "Intelligente Entscheidungen",
      "5-10h Zeitersparnis/Woche",
      "Prioritäts-Support",
    ],
    cta: "KI Workflow anfragen",
    href: "/analyse",
    badge: "Beliebt",
    highlighted: true,
  },
  {
    name: "KI-Agent Basic",
    price: "€1.990",
    description: "Eigenständiger Agent für eine spezifische Aufgabe",
    features: [
      "Chat-Interface",
      "Eine Kernaufgabe",
      "Lernfähig",
      "10-15h Zeitersparnis/Woche",
      "Prioritäts-Support",
    ],
    cta: "Agent anfragen",
    href: "/analyse",
    highlighted: false,
  },
  {
    name: "KI-Agent Pro",
    price: "€2.490",
    description: "Agent mit Zugriff auf deine bestehenden Systeme",
    features: [
      "Alles aus Basic",
      "System-Integrationen",
      "Automatische Aktionen",
      "15-25h Zeitersparnis/Woche",
      "Dedizierter Support",
    ],
    cta: "Pro Agent anfragen",
    href: "/analyse",
    highlighted: false,
  },
]

const trustPoints = [
  {
    icon: Shield,
    text: "DSGVO-konform",
  },
  {
    icon: CreditCard,
    text: "Keine versteckten Kosten",
  },
  {
    icon: Calendar,
    text: "Monatlich kündbar",
  },
]

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

export function Pricing({ className }: PricingProps) {
  return (
    <section
      id="pricing"
      className={cn("relative py-20 md:py-28", className)}
    >
      {/* Background gradient */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent" />

      <div className="container relative z-10 mx-auto px-4">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          transition={{ duration: 0.5 }}
        >
          <SectionHeading
            badge="Transparente Preise"
            headline="Investiere in Effizienz"
            subline="Alle Preise sind Startpreise. Das genaue Angebot erstellen wir nach der kostenlosen Analyse."
          />
        </motion.div>

        {/* Pricing Grid */}
        <motion.div
          className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-4"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
        >
          {pricingTiers.map((tier) => (
            <PricingCard
              key={tier.name}
              name={tier.name}
              price={tier.price}
              description={tier.description}
              features={tier.features}
              cta={tier.cta}
              href={tier.href}
              badge={tier.badge}
              highlighted={tier.highlighted}
            />
          ))}
        </motion.div>

        {/* Trust Points */}
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-6 md:gap-10"
        >
          {trustPoints.map((point) => (
            <div
              key={point.text}
              className="flex items-center gap-2 text-muted-foreground"
            >
              <point.icon className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium">{point.text}</span>
            </div>
          ))}
        </motion.div>

        {/* Monthly Maintenance Note */}
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mx-auto mt-12 max-w-2xl rounded-xl border border-border bg-card/50 p-6 text-center"
        >
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">
              Optionale monatliche Betreuung:
            </span>{" "}
            Ab €149/Monat für Hosting, Updates, Monitoring und Support.
            Monatlich kündbar – du behältst immer die volle Kontrolle.
          </p>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-12 text-center"
        >
          <p className="mb-4 text-lg text-muted-foreground">
            Unsicher welches Paket passt? Wir beraten dich kostenlos.
          </p>
          <Button asChild size="lg" className="group">
            <Link href="/analyse">
              Kostenlose Analyse starten
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
