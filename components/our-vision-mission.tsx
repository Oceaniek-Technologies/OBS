"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"

export function OurVisionMission() {
  const [visionRef, visionInView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  })

  const [missionRef, missionInView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  })

  return (
    <section className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent"></div>
      <div className="absolute top-0 left-0 w-full h-32 bg-[radial-gradient(circle_at_50%_0,rgba(0,0,0,0.1),transparent_70%)]"></div>

      <div className="container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          <motion.div
            ref={visionRef}
            initial={{ opacity: 0, x: -50 }}
            animate={visionInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8 }}
            style={{position: "relative"}}
          >
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-secondary/10 rounded-full -z-10"></div>

            <h2 className="text-4xl font-bold my-8 inline-block relative">
              OUR VISION
              <span className="absolute -bottom-2 left-0 w-1/3 h-1 bg-secondary"></span>
            </h2>

            <p className="text-lg text-muted-foreground mb-12">
              ClassOBS is dedicated to the classification and statutory certification activities that significantly
              ensure standards in the protection of safety of life and property at sea and the prevention of marine
              pollution from ships and other marine structures.
            </p>

            <div className="relative aspect-[16/9] overflow-hidden rounded-lg">
              <div
                className="absolute inset-0 bg-cover bg-center transform transition-transform duration-10000 hover:scale-110"
                style={{ backgroundImage: "url('/10598070.png')" }}
              ></div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/50 to-transparent opacity-30"></div>
            </div>
          </motion.div>

          <motion.div
            ref={missionRef}
            initial={{ opacity: 0, x: 50 }}
            animate={missionInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8 }}
            style={{position: "relative"}}
          >
            <div className="absolute top-10 -right-10 w-40 h-40 bg-primary/10 rounded-full -z-10"></div>

            <h2 className="text-4xl font-bold my-8 inline-block relative">
              OUR MISSION
              <span className="absolute -bottom-2 left-0 w-1/3 h-1 bg-secondary"></span>
            </h2>

            <p className="text-lg text-muted-foreground mb-6">
              ClassOBS is the society founded of maritime solutions, dedicated to safety of life, property and the marine
              environment. We strive to deliver world-class regulatory research, design and environmental standards,
              technical survey, and continuous vessel management services.
            </p>

            <p className="text-lg text-muted-foreground mb-12">
              Our mission is to provide safety for life and property at sea, quality, sustainability, corporate
              responsibility for environmental protection comprise the foundation of our corporate mission.
            </p>

            <div className="relative aspect-[16/9] overflow-hidden rounded-lg">
              <div
                className="absolute inset-0 bg-cover bg-center transform transition-transform duration-10000 hover:scale-110"
                style={{ backgroundImage: "url('/2.png')" }}
              ></div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/50 to-transparent opacity-30"></div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
