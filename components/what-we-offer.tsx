"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Anchor, FileText, Search, Database, Ship, ClipboardCheck } from "lucide-react"

export function WhatWeOffer() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [activeCard, setActiveCard] = useState<number | null>(null)

  const services = [
    {
      title: "CLASSIFICATION SERVICES",
      description:
        "We support the maritime industry through the entire lifecycle of a vessel, from concept to operation, and service fees.",
      icon: Ship,
      image: "/classification.jpg",
    },
    {
      title: "STATUTORY SERVICES",
      description:
        "Being fully qualified to certify vessels under the major international conventions and regulations for safety and environmental protection.",
      icon: ClipboardCheck,
      image: "/services.jpg",
    },
    {
      title: "CERTIFICATION SERVICES",
      description:
        "ClassOBS is a recognized organization for certification services, supporting ship owners and operators with their compliance needs.",
      icon: Anchor,
      image: "/certification.jpg",
    },
    {
      title: "TECHNICAL SERVICES",
      description:
        "We provide technical services that enhance vessel safety through risk assessment, calculations and simulations.",
      icon: FileText,
      image: "/technical.jpg",
    },
    {
      title: "VERIFICATION SERVICES",
      description:
        "Marine Classification Services, vessel inspection and technical audits ensure compliance with all applicable standards and requirements.",
      icon: Search,
      image: "/verification.jpg",
    },
    {
      title: "DIGITALIZATION SERVICES",
      description:
        "We provide digital solutions that streamline IMO reporting, auditing, and inspections for the shipping industry.",
      icon: Database,
      image: "/digital.jpg",
    },
  ]

  return (
    <section className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent"></div>
      <div className="absolute top-0 left-0 w-full h-32 bg-[radial-gradient(circle_at_50%_0,rgba(0,0,0,0.1),transparent_70%)]"></div>

      <div className="container relative z-10">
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
              background: "linear-gradient(to right, var(--primary), rgba(var(--primary-rgb), 0.7))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            WHAT WE OFFER
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              style={{
                cursor: "pointer",
                borderRadius: "0.5rem",
                overflow: "hidden",
                boxShadow: activeCard === index
                  ? "0 10px 32px 0 rgba(0,0,0,0.18), 0 1.5px 4px 0 rgba(0,0,0,0.15)"
                  : "0 2px 8px 0 rgba(0,0,0,0.08)",
                transform: activeCard === index ? "scale(1.02)" : "scale(1)",
                background: "#fff",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                transition: "all 0.5s",
              }}
            //   onMouseEnter={() => setActiveCard(index)}
            //   onMouseLeave={() => setActiveCard(null)}
            >
              <div style={{ position: "relative", height: "12rem", overflow: "hidden" }}>
                <img
                  src={service.image} 
                  alt={service.title}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transition: "transform 0.7s",
                    transform: activeCard === index ? "scale(1.1)" : "scale(1)",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: activeCard === index
                      ? "rgba(0,123,255,0.4)"
                      : "rgba(0,123,255,0.2)",
                    transition: "background 0.5s, opacity 0.5s",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    opacity: activeCard === index ? 1 : 0,
                    transition: "opacity 0.5s",
                  }}
                >
                  <service.icon style={{ width: 64, height: 64, color: "#fff" }} />
                </div>
              </div>
              <div
                style={{
                  padding: "1.5rem",
                  background: activeCard === index
                    ? "#007bff"
                    : "#fff",
                  color: activeCard === index ? "#fff" : "#000",
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "flex-start",
                  transition: "background 0.5s, color 0.5s",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem" }}>
                  <service.icon
                    style={{
                      width: 24,
                      height: 24,
                      color: activeCard === index ? "#ffb400" : "#007bff",
                      transition: "color 0.5s",
                    }}
                  />
                  <h3 style={{ fontSize: "1.25rem", fontWeight: "bold", margin: 0 }}>{service.title}</h3>
                </div>
                <p
                  style={{
                    color: activeCard === index
                      ? "rgba(255,255,255,0.8)"
                      : "#6b7280",
                    margin: 0,
                    transition: "color 0.5s",
                  }}
                >
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
