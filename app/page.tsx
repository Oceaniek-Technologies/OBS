import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/hero-section"
import { WhatIsClassnr } from "@/components/what-is-classnr"
import { OurVisionMission } from "@/components/our-vision-mission"
import { WhyChooseUs } from "@/components/why-choose-us"

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      <HeroSection />
      <WhatIsClassnr />
      <OurVisionMission />
      <WhyChooseUs />
      <Footer />
    </main>
  )
}
