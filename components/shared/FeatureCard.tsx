"use client"

import { motion } from "framer-motion"
import { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface FeatureCardProps {
  icon: LucideIcon
  title: string
  description: string
  iconColor?: "default" | "primary" | "accent" | "destructive" | "success"
  className?: string
}

const iconColorVariants = {
  default: "text-muted-foreground",
  primary: "text-primary",
  accent: "text-cyan-500",
  destructive: "text-red-500",
  success: "text-green-500",
}

const iconBgVariants = {
  default: "bg-muted",
  primary: "bg-primary/10",
  accent: "bg-cyan-500/10",
  destructive: "bg-red-500/10",
  success: "bg-green-500/10",
}

export function FeatureCard({
  icon: Icon,
  title,
  description,
  iconColor = "default",
  className,
}: FeatureCardProps) {
  return (
    <motion.div
      className={cn(
        "group rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5",
        className
      )}
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <div
        className={cn(
          "mb-4 inline-flex rounded-lg p-3",
          iconBgVariants[iconColor]
        )}
      >
        <Icon className={cn("h-6 w-6", iconColorVariants[iconColor])} />
      </div>
      <h3 className="mb-2 text-lg font-semibold text-foreground">{title}</h3>
      <p className="text-sm leading-relaxed text-muted-foreground">
        {description}
      </p>
    </motion.div>
  )
}
