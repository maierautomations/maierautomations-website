"use client"

import { motion } from "framer-motion"
import { MessageSquare, PenTool, Rocket } from "lucide-react"
import { cn } from "@/lib/utils"
import { SectionHeading } from "@/components/shared/SectionHeading"
import { StepCard } from "@/components/shared/StepCard"

interface HowItWorksProps {
  className?: string
}

const steps = [
  {
    number: "01",
    icon: MessageSquare,
    title: "Kostenlose Analyse",
    description:
      "Sag uns, welcher Prozess dich Zeit kostet. Wir analysieren das Potenzial und melden uns mit konkreten Ideen.",
  },
  {
    number: "02",
    icon: PenTool,
    title: "Individuelle Lösung",
    description:
      "Wir entwickeln maßgeschneiderte Workflows und KI-Agenten – genau auf deine Anforderungen zugeschnitten.",
  },
  {
    number: "03",
    icon: Rocket,
    title: "Live & Läuft",
    description:
      "Deine Automatisierung geht live. Wir monitoren, optimieren und sind bei Fragen immer für dich da.",
  },
]

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.2,
    },
  },
}

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
}

export function HowItWorks({ className }: HowItWorksProps) {
  return (
    <section
      id="how-it-works"
      className={cn("py-20 md:py-28", className)}
    >
      <div className="container mx-auto px-4">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          transition={{ duration: 0.5 }}
        >
          <SectionHeading
            badge="So einfach geht's"
            headline="In 3 Schritten zur Automatisierung"
            subline="Kein technisches Wissen nötig – wir kümmern uns um alles."
          />
        </motion.div>

        <motion.div
          className="grid gap-16 lg:grid-cols-3 lg:gap-8"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          {steps.map((step, index) => (
            <motion.div key={step.number} variants={fadeInUp}>
              <StepCard
                number={step.number}
                icon={step.icon}
                title={step.title}
                description={step.description}
                isLast={index === steps.length - 1}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
