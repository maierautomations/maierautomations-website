"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Check, ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

interface PricingCardProps {
  name: string
  price: string
  pricePrefix?: string
  priceSuffix?: string
  description: string
  features: string[]
  cta: string
  href: string
  badge?: string
  highlighted?: boolean
  className?: string
}

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
}

export function PricingCard({
  name,
  price,
  pricePrefix = "ab",
  priceSuffix = "einmalig",
  description,
  features,
  cta,
  href,
  badge,
  highlighted = false,
  className,
}: PricingCardProps) {
  return (
    <motion.div
      variants={fadeInUp}
      className={cn(
        "relative flex flex-col rounded-2xl border p-6 transition-all duration-300 hover:shadow-lg md:p-8",
        highlighted
          ? "border-primary/50 bg-primary/5 shadow-lg shadow-primary/10 hover:border-primary/70 hover:shadow-primary/20"
          : "border-border bg-card/50 hover:border-primary/30 hover:shadow-primary/5",
        className
      )}
    >
      {/* Badge */}
      {badge && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="inline-block rounded-full bg-primary px-4 py-1 text-xs font-semibold text-primary-foreground">
            {badge}
          </span>
        </div>
      )}

      {/* Header */}
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-foreground">{name}</h3>
        <p className="mt-2 text-sm text-muted-foreground">{description}</p>
      </div>

      {/* Price */}
      <div className="mb-6">
        <div className="flex items-baseline gap-1">
          {pricePrefix && (
            <span className="text-sm text-muted-foreground">{pricePrefix}</span>
          )}
          <span className="text-4xl font-bold tracking-tight text-foreground">
            {price}
          </span>
        </div>
        {priceSuffix && (
          <span className="text-sm text-muted-foreground">{priceSuffix}</span>
        )}
      </div>

      {/* Features */}
      <ul className="mb-8 flex-1 space-y-3">
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-3">
            <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
            <span className="text-sm text-muted-foreground">{feature}</span>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <Button
        asChild
        size="lg"
        variant={highlighted ? "default" : "outline"}
        className="group w-full"
      >
        <Link href={href}>
          {cta}
          <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </Button>
    </motion.div>
  )
}
