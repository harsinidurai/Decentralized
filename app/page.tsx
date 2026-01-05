import { HeroSection } from "@/components/hero-section"
import { WhatWeDoSection } from "@/components/what-we-do-section"
import { RoadmapSection } from "@/components/roadmap-section"
import { CoreFeaturesSection } from "@/components/core-features-section"
import { KeyInnovationsSection } from "@/components/key-innovations-section"
import { JoinSection } from "@/components/join-section"
import { Header } from "@/components/header"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <WhatWeDoSection />
      <RoadmapSection />
      <CoreFeaturesSection />
      <KeyInnovationsSection />
      <JoinSection />
    </main>
  )
}
