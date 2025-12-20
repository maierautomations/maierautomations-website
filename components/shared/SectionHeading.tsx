import { cn } from "@/lib/utils"

interface SectionHeadingProps {
  badge?: string
  headline: string
  subline?: string
  centered?: boolean
  className?: string
}

export function SectionHeading({
  badge,
  headline,
  subline,
  centered = true,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-12 md:mb-16",
        centered && "text-center",
        className
      )}
    >
      {badge && (
        <span className="mb-4 inline-block rounded-full border border-border bg-background/50 px-4 py-1.5 text-sm font-medium text-muted-foreground">
          {badge}
        </span>
      )}
      <h2
        className={cn(
          "text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl",
          badge && "mt-4"
        )}
      >
        {headline}
      </h2>
      {subline && (
        <p
          className={cn(
            "mt-4 text-lg text-muted-foreground md:text-xl",
            centered && "mx-auto max-w-2xl"
          )}
        >
          {subline}
        </p>
      )}
    </div>
  )
}
