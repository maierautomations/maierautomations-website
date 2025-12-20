import { Hero } from "@/components/sections/Hero"

export default function Home() {
  return (
    <>
      <Hero />

      {/* Placeholder für "How it Works" Section - wird in Phase 3 erstellt */}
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
