"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight, CheckCircle, Shield, User } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

interface HeroProps {
  className?: string
}

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.15,
    },
  },
}

const trustIndicators = [
  { icon: CheckCircle, text: "Monatlich kündbar" },
  { icon: Shield, text: "Deutsche Server" },
  { icon: User, text: "Persönlicher Ansprechpartner" },
]

export function Hero({ className }: HeroProps) {
  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    const target = document.querySelector("#how-it-works")
    if (target) {
      target.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section
      className={cn(
        "relative flex min-h-[90vh] items-center justify-center overflow-hidden pt-20",
        className
      )}
    >
      {/* Background Gradient */}
      <div className="pointer-events-none absolute inset-0">
        {/* Radial gradient glow */}
        <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-3xl" />
        {/* Subtle gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-background/80" />
      </div>

      <motion.div
        className="container relative z-10 mx-auto px-4"
        variants={staggerContainer}
        initial="initial"
        animate="animate"
      >
        <div className="mx-auto max-w-4xl text-center">
          {/* Trust Badge */}
          <motion.div
            variants={fadeInUp}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/50 px-4 py-2 text-sm font-medium text-muted-foreground backdrop-blur-sm">
              <span className="text-base">🇩🇪</span>
              100% DSGVO-konform · Deutsche Server
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={fadeInUp}
            transition={{ duration: 0.5 }}
            className="mb-6 text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl"
          >
            Dein Team verschwendet Stunden mit Aufgaben, die eine KI in{" "}
            <span className="text-primary">Sekunden</span> erledigt
          </motion.h1>

          {/* Subline */}
          <motion.p
            variants={fadeInUp}
            transition={{ duration: 0.5 }}
            className="mx-auto mb-10 max-w-2xl text-lg text-muted-foreground md:text-xl"
          >
            Mit n8n Workflows und KI-Agenten automatisieren wir repetitive
            Aufgaben – damit du dich auf das konzentrieren kannst, was wirklich
            zählt.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={fadeInUp}
            transition={{ duration: 0.5 }}
            className="mb-12 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Button
              asChild
              size="lg"
              className="group w-full sm:w-auto"
            >
              <Link href="/analyse">
                Kostenlose Analyse starten
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="w-full sm:w-auto"
            >
              <a href="#how-it-works" onClick={handleSmoothScroll}>
                So funktioniert&apos;s
              </a>
            </Button>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            variants={fadeInUp}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center justify-center gap-6 sm:flex-row sm:gap-8"
          >
            {trustIndicators.map((item) => (
              <div
                key={item.text}
                className="flex items-center gap-2 text-sm text-muted-foreground"
              >
                <item.icon className="h-4 w-4 text-primary" />
                <span>{item.text}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
