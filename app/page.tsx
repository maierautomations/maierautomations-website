import { Hero } from "@/components/sections/Hero"
import { PainPoints } from "@/components/sections/PainPoints"
import { Solution } from "@/components/sections/Solution"
import { HowItWorks } from "@/components/sections/HowItWorks"
import { ServicesOverview } from "@/components/sections/ServicesOverview"
import { ROICalculator } from "@/components/sections/ROICalculator"
import { WorkflowDemo } from "@/components/sections/WorkflowDemo"
import { BeforeAfter } from "@/components/sections/BeforeAfter"

export default function Home() {
  return (
    <>
      <Hero />
      <PainPoints />
      <Solution />
      <HowItWorks />
      <ServicesOverview />
      <ROICalculator />
      <WorkflowDemo />
      <BeforeAfter />

      {/* Placeholder für nächste Sections */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
            Nächste Phase
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground">
            Pricing Preview & Trust Sections kommen hier
          </h2>
        </div>
      </section>
    </>
  )
}
