"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { X, Check, ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { SectionHeading } from "@/components/shared/SectionHeading"
import { Button } from "@/components/ui/button"

interface BeforeAfterProps {
  className?: string
}

const beforeItems = [
  "Stundenlang E-Mails manuell sortieren",
  "Copy-Paste zwischen verschiedenen Tools",
  "Vergessene Follow-ups und verlorene Leads",
  "Überstunden für repetitive Aufgaben",
  "Keine Zeit für strategische Arbeit",
  "Stress und Überlastung im Team",
]

const afterItems = [
  "E-Mails werden automatisch kategorisiert",
  "Alle Tools kommunizieren nahtlos",
  "Automatische Follow-ups, kein Lead geht verloren",
  "Team fokussiert auf wichtige Aufgaben",
  "Mehr Zeit für Wachstum und Strategie",
  "Entspanntes, effizientes Arbeiten",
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

const fadeInLeft = {
  initial: { opacity: 0, x: -20 },
  animate: { opacity: 1, x: 0 },
}

const fadeInRight = {
  initial: { opacity: 0, x: 20 },
  animate: { opacity: 1, x: 0 },
}

export function BeforeAfter({ className }: BeforeAfterProps) {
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
            badge="Der Unterschied"
            headline="Vorher vs. Nachher"
          />
        </motion.div>

        {/* Comparison Grid */}
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2 md:gap-8">
          {/* Before Card */}
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInLeft}
            transition={{ duration: 0.5 }}
            className="group rounded-2xl border border-red-500/20 bg-red-500/5 p-6 transition-all duration-300 hover:border-red-500/30 hover:shadow-lg hover:shadow-red-500/5 md:p-8"
          >
            {/* Header Badge */}
            <div className="mb-6">
              <span className="inline-block rounded-full bg-red-500/10 px-4 py-1.5 text-sm font-medium text-red-500">
                Ohne Automatisierung
              </span>
            </div>

            {/* List */}
            <motion.ul
              className="space-y-4"
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
            >
              {beforeItems.map((item) => (
                <motion.li
                  key={item}
                  variants={fadeInUp}
                  className="flex items-start gap-3"
                >
                  <X className="mt-0.5 h-5 w-5 shrink-0 text-red-500" />
                  <span className="text-sm text-muted-foreground">{item}</span>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          {/* After Card */}
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInRight}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="group rounded-2xl border border-green-500/20 bg-green-500/5 p-6 transition-all duration-300 hover:border-green-500/30 hover:shadow-lg hover:shadow-green-500/5 md:p-8"
          >
            {/* Header Badge */}
            <div className="mb-6">
              <span className="inline-block rounded-full bg-green-500/10 px-4 py-1.5 text-sm font-medium text-green-500">
                Mit Maier Automations
              </span>
            </div>

            {/* List */}
            <motion.ul
              className="space-y-4"
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
            >
              {afterItems.map((item) => (
                <motion.li
                  key={item}
                  variants={fadeInUp}
                  className="flex items-start gap-3"
                >
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-green-500" />
                  <span className="text-sm text-foreground">{item}</span>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        </div>

        {/* CTA */}
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <p className="mb-4 text-lg text-muted-foreground">
            Welche Prozesse kosten dich am meisten Zeit?
          </p>
          <Button asChild size="lg" className="group">
            <Link href="/analyse">
              Jetzt analysieren
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
