import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { OurVisionMission } from "@/components/our-vision-mission"
import { WhatWeOffer } from "@/components/what-we-offer"

export default function AboutPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />

      <section className="h-[70vh] flex justify-center align-middle items-center py-20 bg-gradient-to-b from-primary/90 via-primary/70 to-primary/50">
        <div className="container relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">About OBS</h1>
            <p className="text-lg text-white/80 max-w-2xl">
              Oceaniek Bureau Of Shipping (OBS) is a leading classification society providing maritime services to
              ensure safety, security, and environmental protection for vessels worldwide.
            </p>
          </div>
        </div>
        <div className="absolute inset-0 bg-[url('/abstract-ocean-waves.png')] opacity-20 bg-cover bg-center mix-blend-overlay"></div>
      </section>

      <OurVisionMission />
      <WhatWeOffer />

      <Footer />
    </main>
  )
}
