"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { GitBranch, Bot, Check, ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { SectionHeading } from "@/components/shared/SectionHeading"
import { Button } from "@/components/ui/button"

interface ServicesOverviewProps {
  className?: string
}

const services = [
  {
    icon: GitBranch,
    title: "n8n Workflows",
    description:
      "Verbinde deine Tools und automatisiere Prozesse. Vom einfachen Trigger bis zur KI-gestützten Entscheidung.",
    features: [
      "Ab €499 einmalig",
      "3-10 Stunden Zeitersparnis/Woche",
      "Läuft auf deutschen Servern",
    ],
    href: "/workflows",
    badge: null,
  },
  {
    icon: Bot,
    title: "KI-Agenten",
    description:
      "Intelligente Assistenten, die eigenständig Aufgaben erledigen. E-Mails beantworten, Daten analysieren, Kunden beraten.",
    features: [
      "Ab €1.990 einmalig",
      "10-30 Stunden Zeitersparnis/Woche",
      "Lernt aus deinen Daten",
    ],
    href: "/ki-agenten",
    badge: "Beliebt",
  },
]

const fadeInLeft = {
  initial: { opacity: 0, x: -30 },
  animate: { opacity: 1, x: 0 },
}

const fadeInRight = {
  initial: { opacity: 0, x: 30 },
  animate: { opacity: 1, x: 0 },
}

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
}

export function ServicesOverview({ className }: ServicesOverviewProps) {
  return (
    <section
      className={cn(
        "relative py-20 md:py-28",
        className
      )}
    >
      {/* Subtle background */}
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
            badge="Unsere Leistungen"
            headline="Workflows & KI-Agenten"
            subline="Von einfacher Automatisierung bis zum intelligenten Assistenten – wir haben die passende Lösung."
          />
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-2">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, margin: "-100px" }}
              variants={index === 0 ? fadeInLeft : fadeInRight}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card p-8 transition-all duration-300 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5">
                {/* Popular Badge */}
                {service.badge && (
                  <div className="absolute right-6 top-6">
                    <span className="rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
                      {service.badge}
                    </span>
                  </div>
                )}

                {/* Icon */}
                <div className="mb-6 inline-flex rounded-xl bg-primary/10 p-4">
                  <service.icon className="h-8 w-8 text-primary" />
                </div>

                {/* Title & Description */}
                <h3 className="mb-3 text-2xl font-bold text-foreground">
                  {service.title}
                </h3>
                <p className="mb-6 text-muted-foreground">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="mb-8 space-y-3">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-3 text-sm text-foreground"
                    >
                      <Check className="h-5 w-5 shrink-0 text-green-500" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Button asChild variant="outline" className="group/btn">
                  <Link href={service.href}>
                    Mehr erfahren
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                  </Link>
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
