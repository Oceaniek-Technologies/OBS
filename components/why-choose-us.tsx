"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Shield, Award, Globe, CheckCircle } from "lucide-react"

export function WhyChooseUs() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [activeFeature, setActiveFeature] = useState<string | null>(null)

  const features = [
    {
      id: "safety",
      title: "SAFETY IS OUR PRIORITY",
      icon: Shield,
      description:
        "In order to ensure safety, ClassOBS provides surveys, auditing, services, certification, standards and more.",
    },
    {
      id: "leadership",
      title: "LEADERSHIP",
      icon: Award,
      description:
        "Our experienced maritime professionals are knowledgeable and dedicated to providing excellent service to our clients.",
    },
    {
      id: "global",
      title: "GLOBAL NETWORK",
      icon: Globe,
      description: "ClassOBS maintains an ever-expanding global network presence. We have offices in many countries.",
    },
    {
      id: "quality",
      title: "QUALITY ASSURED",
      icon: CheckCircle,
      description:
        "To ensure and enhance the quality of services with the highest, ClassOBS maintains a quality system.",
    },
  ]

  const services = [
    {
      title: "SHIP SAFETY",
      description: "We specialize in assessment and importance of ship safety management and compliance.",
    },
    {
      title: "DIGITALIZATION",
      description: "We provide solutions for IMO and compliance with our business intelligence and data analytics.",
    },
    {
      title: "CERTIFICATIONS",
      description: "We provide certifications for safety, quality, and marine environmental issues and more.",
    },
    {
      title: "ACHIEVEMENTS",
      description: "ClassOBS has achieved numerous certifications and approvals over our long history of service.",
    },
  ]

  return (
    <section className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 -z-10 skew-x-12"></div>

      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          style={{
            textAlign: "center",
            marginBottom: "4rem",
          }}
        >
          <h2
            style={{
              fontSize: "2.25rem",
              fontWeight: "bold",
              marginBottom: "1rem",
              background: "linear-gradient(to right, #0ea5e9, rgba(14,165,233,0.7))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            WHY CHOOSE US
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-12">
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              style={{
                fontSize: "1.125rem",
                color: "#6b7280", // Tailwind's text-muted-foreground
                lineHeight: "1.75rem",
                marginBottom: "1rem",
              }}
            >
              As a classification society, the founding member is better known as ClassOBS in history. We provide rules
              for design of the vessels, their survey, and the issue of certificates of compliance.
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              style={{
                fontSize: "1.125rem",
                color: "#6b7280", // Tailwind's text-muted-foreground
                lineHeight: "1.75rem",
                marginBottom: "1rem",
              }}
            >
              In order to ensure the safety of the ships at sea, ClassOBS provides a full range of survey, auditing, and
              services, including vessel safety and statutory surveys, ISM, ISPS, and MLC certification, material and
              equipment certification, and occupational health and safety management systems in accordance with
              recognized standards.
            </motion.p>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div className="group">
                  <motion.div
                    key={feature.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                  >
                    <div
                      className={`p-6 rounded-lg transition-all duration-300 ${
                        activeFeature === feature.id ? "bg-primary text-white" : "bg-primary/5 hover:bg-primary/10"
                      }`}
                      onMouseEnter={() => setActiveFeature(feature.id)}
                      onMouseLeave={() => setActiveFeature(null)}
                    >
                      <feature.icon
                        className={`w-10 h-10 mb-4 transition-colors duration-300 ${
                          activeFeature === feature.id ? "text-secondary" : "text-primary"
                        }`}
                      />
                      <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                      <p
                        className={`text-sm transition-colors duration-300 ${
                          activeFeature === feature.id ? "text-white/80" : "text-muted-foreground"
                        }`}
                      >
                        {feature.description}
                      </p>
                    </div>
                  </motion.div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {services.map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                  style={{
                    cursor: "pointer",
                  }}
                >
                  <div
                    style={{
                      borderLeft: "4px solid #fbbf24", // Example secondary color
                      paddingLeft: "1rem",
                      paddingTop: "0.5rem",
                      paddingBottom: "0.5rem",
                      transition: "padding-left 0.3s",
                    }}
                    onMouseEnter={e => (e.currentTarget.style.paddingLeft = "1.5rem")}
                    onMouseLeave={e => (e.currentTarget.style.paddingLeft = "1rem")}
                  >
                    <h3
                      style={{
                        fontSize: "1.25rem",
                        fontWeight: "bold",
                        color: "#0ea5e9", // Example primary color
                        marginBottom: "0.5rem",
                        transition: "color 0.3s",
                      }}
                      onMouseEnter={e => (e.currentTarget.style.color = "#fbbf24")}
                      onMouseLeave={e => (e.currentTarget.style.color = "#0ea5e9")}
                    >
                      {service.title}
                    </h3>
                    <p style={{ color: "#6b7280" }}>{service.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.8 }}
            style={{position: "relative"}}
          >
            <div className="sticky top-24">
              <div className="relative aspect-[3/4] overflow-hidden rounded-lg">
                <div
                  className="absolute inset-0 bg-cover bg-center transform transition-transform duration-10000 hover:scale-110"
                  style={{ backgroundImage: "url('/2150785180.jpg')" }}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-t from-primary/70 to-transparent opacity-30"></div>
              </div>
              <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-secondary/10 rounded-full -z-10"></div>
              <div className="absolute -top-8 -left-8 w-32 h-32 bg-primary/10 rounded-full -z-10"></div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
