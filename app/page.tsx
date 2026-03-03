import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/hero-section"
import { WhatIsClassOBS } from "@/components/what-is-classOBS"
import { OurVisionMission } from "@/components/our-vision-mission"
import { WhyChooseUs } from "@/components/why-choose-us"

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      <HeroSection />
      <WhatIsClassOBS />
      <OurVisionMission />
      <WhyChooseUs />
      <Footer />
    </main>
  )
}
