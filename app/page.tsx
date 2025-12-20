import { Hero } from "@/components/sections/Hero"
import { PainPoints } from "@/components/sections/PainPoints"
import { Solution } from "@/components/sections/Solution"

export default function Home() {
  return (
    <>
      <Hero />
      <PainPoints />
      <Solution />

      {/* Placeholder für "How it Works" Section - wird in Phase 4 erstellt */}
      <section id="how-it-works" className="py-20">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
            Nächste Phase
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground">
            How it Works Section kommt hier
          </h2>
        </div>
      </section>
    </>
  )
}
