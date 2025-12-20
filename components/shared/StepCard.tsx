"use client"

import { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface StepCardProps {
  number: string
  title: string
  description: string
  icon: LucideIcon
  isLast?: boolean
  className?: string
}

export function StepCard({
  number,
  title,
  description,
  icon: Icon,
  isLast = false,
  className,
}: StepCardProps) {
  return (
    <div className={cn("relative flex flex-col items-center", className)}>
      {/* Connector Line - horizontal on desktop, vertical on mobile */}
      {!isLast && (
        <>
          {/* Desktop connector */}
          <div className="absolute left-[calc(50%+40px)] top-10 hidden h-[2px] w-[calc(100%-80px)] border-t-2 border-dashed border-border lg:block" />
          {/* Mobile connector */}
          <div className="absolute left-1/2 top-[calc(100%)] hidden h-8 w-[2px] -translate-x-1/2 border-l-2 border-dashed border-border max-lg:block" />
        </>
      )}

      {/* Step Number Background */}
      <div className="absolute -top-4 text-8xl font-bold text-primary/5 select-none">
        {number}
      </div>

      {/* Icon Circle */}
      <div className="relative z-10 mb-6 flex h-20 w-20 items-center justify-center rounded-full border-2 border-primary/20 bg-background">
        <Icon className="h-8 w-8 text-primary" />
      </div>

      {/* Content */}
      <div className="text-center">
        <h3 className="mb-2 text-xl font-semibold text-foreground">{title}</h3>
        <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
      </div>
    </div>
  )
}
