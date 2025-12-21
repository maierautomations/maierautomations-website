import { Hero } from "@/components/sections/Hero"
import { PainPoints } from "@/components/sections/PainPoints"
import { Solution } from "@/components/sections/Solution"
import { HowItWorks } from "@/components/sections/HowItWorks"
import { ServicesOverview } from "@/components/sections/ServicesOverview"
import { ROICalculator } from "@/components/sections/ROICalculator"
import { WorkflowDemo } from "@/components/sections/WorkflowDemo"
import { BeforeAfter } from "@/components/sections/BeforeAfter"
import { Pricing } from "@/components/sections/Pricing"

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
      <Pricing />
    </>
  )
}
