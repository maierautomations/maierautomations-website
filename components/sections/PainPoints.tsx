"use client"

import { motion } from "framer-motion"
import { Clock, RefreshCw, UserX } from "lucide-react"
import { cn } from "@/lib/utils"
import { SectionHeading } from "@/components/shared/SectionHeading"
import { FeatureCard } from "@/components/shared/FeatureCard"

interface PainPointsProps {
  className?: string
}

const painPoints = [
  {
    icon: Clock,
    title: "Stundenlang im Tool-Chaos",
    description:
      "Du wechselst ständig zwischen E-Mail, CRM, Excel und Chat – und verlierst dabei wertvolle Zeit.",
  },
  {
    icon: RefreshCw,
    title: "Immer die gleichen Aufgaben",
    description:
      "Copy-Paste, Daten übertragen, Follow-ups schicken – jeden Tag das Gleiche, obwohl es automatisiert sein könnte.",
  },
  {
    icon: UserX,
    title: "Fehler durch Überlastung",
    description:
      "Vergessene E-Mails, verlorene Leads, falsche Daten – weil Menschen keine Maschinen sind.",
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

export function PainPoints({ className }: PainPointsProps) {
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
            badge="Das Problem"
            headline="Kommt dir das bekannt vor?"
          />
        </motion.div>

        <motion.div
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          {painPoints.map((point) => (
            <motion.div key={point.title} variants={fadeInUp}>
              <FeatureCard
                icon={point.icon}
                title={point.title}
                description={point.description}
                iconColor="destructive"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
