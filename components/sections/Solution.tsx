"use client"

import { motion } from "framer-motion"
import { GitBranch, Bot, Shield } from "lucide-react"
import { cn } from "@/lib/utils"
import { SectionHeading } from "@/components/shared/SectionHeading"
import { FeatureCard } from "@/components/shared/FeatureCard"

interface SolutionProps {
  className?: string
}

const solutions = [
  {
    icon: GitBranch,
    title: "Intelligente Workflows",
    description:
      "Wir verbinden all deine Tools zu einem nahtlosen System. Daten fließen automatisch – ohne manuelles Eingreifen.",
    iconColor: "primary" as const,
  },
  {
    icon: Bot,
    title: "KI die mitdenkt",
    description:
      "Unsere KI-Agenten verstehen Kontext, treffen Entscheidungen und erledigen komplexe Aufgaben eigenständig.",
    iconColor: "accent" as const,
  },
  {
    icon: Shield,
    title: "100% in deiner Kontrolle",
    description:
      "Deutsche Server, DSGVO-konform, monatlich kündbar. Du behältst immer die volle Kontrolle über deine Daten.",
    iconColor: "success" as const,
  },
]

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
}

export function Solution({ className }: SolutionProps) {
  return (
    <section
      className={cn(
        "relative py-20 md:py-28",
        className
      )}
    >
      {/* Subtle background gradient */}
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
            badge="Die Lösung"
            headline="Automatisierung, die wirklich funktioniert"
            subline="Wir verbinden deine Tools und lassen KI die Arbeit machen – während du dich auf Wichtiges konzentrierst."
          />
        </motion.div>

        <motion.div
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          {solutions.map((solution) => (
            <motion.div key={solution.title} variants={fadeInUp}>
              <FeatureCard
                icon={solution.icon}
                title={solution.title}
                description={solution.description}
                iconColor={solution.iconColor}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
