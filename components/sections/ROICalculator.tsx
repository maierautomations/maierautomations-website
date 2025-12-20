"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight, TrendingUp } from "lucide-react"
import { cn } from "@/lib/utils"
import { SectionHeading } from "@/components/shared/SectionHeading"
import { AnimatedCounter } from "@/components/shared/AnimatedCounter"
import { Slider } from "@/components/ui/slider"
import { Button } from "@/components/ui/button"

interface ROICalculatorProps {
  className?: string
}

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
}

export function ROICalculator({ className }: ROICalculatorProps) {
  const [hoursPerWeek, setHoursPerWeek] = useState(10)
  const [hourlyRate, setHourlyRate] = useState(50)

  // Berechnungen
  const yearlyManualCost = hoursPerWeek * hourlyRate * 52

  // Geschätzte Automatisierungskosten
  const automationInvestment = 2500 // Einmalig
  const monthlyMaintenance = 200 // Monatlich
  const yearlyAutomationCost = automationInvestment + monthlyMaintenance * 12

  // Ersparnis (80% Zeitersparnis angenommen)
  const timeSavingsPercent = 0.8
  const yearlySavings = Math.max(
    0,
    yearlyManualCost * timeSavingsPercent - yearlyAutomationCost
  )

  // ROI
  const roi = yearlyAutomationCost > 0
    ? Math.round((yearlySavings / yearlyAutomationCost) * 100)
    : 0

  return (
    <section className={cn("py-20 md:py-28", className)}>
      <div className="container mx-auto px-4">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          transition={{ duration: 0.5 }}
        >
          <SectionHeading
            badge="ROI Rechner"
            headline="Berechne deine Ersparnis"
            subline="Finde heraus, wie viel Zeit und Geld du mit Automatisierung sparen kannst."
          />
        </motion.div>

        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mx-auto max-w-3xl"
        >
          {/* Calculator Card */}
          <div className="relative overflow-hidden rounded-2xl border border-primary/20 bg-card/50 p-6 backdrop-blur-sm md:p-10">
            {/* Gradient Border Effect */}
            <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />

            <div className="relative z-10">
              {/* Sliders */}
              <div className="space-y-8">
                {/* Hours Slider */}
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <label className="text-sm font-medium text-foreground">
                      Stunden pro Woche für manuelle Aufgaben
                    </label>
                    <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">
                      {hoursPerWeek} Std/Woche
                    </span>
                  </div>
                  <Slider
                    value={[hoursPerWeek]}
                    onValueChange={(value) => setHoursPerWeek(value[0])}
                    min={1}
                    max={40}
                    step={1}
                    className="py-2"
                  />
                  <div className="mt-2 flex justify-between text-xs text-muted-foreground">
                    <span>1 Std</span>
                    <span>40 Std</span>
                  </div>
                </div>

                {/* Hourly Rate Slider */}
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <label className="text-sm font-medium text-foreground">
                      Durchschnittlicher Stundensatz (inkl. Nebenkosten)
                    </label>
                    <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">
                      €{hourlyRate}/Std
                    </span>
                  </div>
                  <Slider
                    value={[hourlyRate]}
                    onValueChange={(value) => setHourlyRate(value[0])}
                    min={20}
                    max={150}
                    step={5}
                    className="py-2"
                  />
                  <div className="mt-2 flex justify-between text-xs text-muted-foreground">
                    <span>€20</span>
                    <span>€150</span>
                  </div>
                </div>
              </div>

              {/* Divider */}
              <div className="my-8 border-t border-border" />

              {/* Results */}
              <div className="grid gap-6 md:grid-cols-3">
                {/* Manual Cost */}
                <div className="text-center">
                  <p className="mb-2 text-sm text-muted-foreground">
                    Kosten ohne Automatisierung
                  </p>
                  <p className="text-2xl font-bold text-red-500 md:text-3xl">
                    <AnimatedCounter
                      value={yearlyManualCost}
                      prefix="€"
                      suffix="/Jahr"
                    />
                  </p>
                </div>

                {/* Investment */}
                <div className="text-center">
                  <p className="mb-2 text-sm text-muted-foreground">
                    Investition mit uns
                  </p>
                  <p className="text-2xl font-bold text-foreground md:text-3xl">
                    <AnimatedCounter
                      value={yearlyAutomationCost}
                      prefix="€"
                      suffix="/Jahr"
                    />
                  </p>
                </div>

                {/* Savings */}
                <div className="text-center">
                  <p className="mb-2 text-sm text-muted-foreground">
                    Deine jährliche Ersparnis
                  </p>
                  <p className="text-2xl font-bold text-green-500 md:text-3xl">
                    <AnimatedCounter
                      value={yearlySavings}
                      prefix="€"
                      suffix="/Jahr"
                    />
                  </p>
                </div>
              </div>

              {/* ROI Badge */}
              {roi > 0 && (
                <div className="mt-6 flex justify-center">
                  <div className="inline-flex items-center gap-2 rounded-full bg-green-500/10 px-4 py-2 text-green-500">
                    <TrendingUp className="h-5 w-5" />
                    <span className="font-semibold">{roi}% ROI im ersten Jahr</span>
                  </div>
                </div>
              )}

              {/* CTA */}
              <div className="mt-10 text-center">
                <p className="mb-4 text-lg text-muted-foreground">
                  Bei deinen Zahlen sparst du{" "}
                  <span className="font-semibold text-green-500">
                    €{yearlySavings.toLocaleString("de-DE")}
                  </span>{" "}
                  pro Jahr
                </p>
                <Button asChild size="lg" className="group">
                  <Link href="/analyse">
                    Kostenlose Analyse starten
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
                <p className="mt-3 text-sm text-muted-foreground">
                  In 15 Minuten zeigen wir dir, wie
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
