"use client"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { useEffect, useState } from "react"

export function WhatIsClassOBS() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  // Responsive state for window width
  const [isLargeScreen, setIsLargeScreen] = useState(false)

  useEffect(() => {
    if (typeof window !== "undefined") {
      const handleResize = () => {
        setIsLargeScreen(window.innerWidth >= 1024)
      }
      handleResize()
      window.addEventListener("resize", handleResize)
      return () => window.removeEventListener("resize", handleResize)
    }
  }, [])

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  }

  return (
    <section className="py-24 md:py-32 overflow-hidden">
      <div className="container">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={containerVariants}
          style={{
            maxWidth: "72rem",
            marginLeft: "auto",
            marginRight: "auto",
          }}
        >
          <motion.div
            variants={itemVariants}
            style={{
              marginBottom: "4rem",
              textAlign: "center",
            }}
          >
            <h2 className="text-5xl font-bold mb-4">WHAT IS OBS CLASS?</h2>
            <p
              style={{
                fontSize: "1.125rem",
                color: "var(--muted-foreground)",
                maxWidth: "48rem",
                marginLeft: "auto",
                marginRight: "auto",
              }}
            >
              A GLOBAL LEADER IN TESTING, INSPECTION AND CERTIFICATION(TIC), DELIVERING HIGH QUALITY SERVICES
            </p>
          </motion.div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: isLargeScreen
                ? "repeat(12, minmax(0, 1fr))"
                : "1fr",
              gap: "4rem",
            }}
          >
            <motion.div
              variants={itemVariants}
              style={{
                gridColumn: isLargeScreen ? "span 5 / span 5" : undefined,
                position: "relative",
              }}
            >
              <div
                style={{
                  aspectRatio: "8 / 13",
                  position: "relative",
                  overflow: "hidden",
                  borderRadius: "0.5rem",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    height: "100%",
                    backgroundImage: "url('/main2.jpg')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    transition: "transform 10s",
                  }}
                ></div>
              </div>
              <div
                style={{
                  position: "absolute",
                  bottom: "-2rem",
                  right: "-2rem",
                  width: "16rem",
                  height: "16rem",
                  background: "rgba(var(--secondary-rgb), 0.1)",
                  borderRadius: "9999px",
                  zIndex: -10,
                }}
              ></div>
              <div
                style={{
                  position: "absolute",
                  top: "-2rem",
                  left: "-2rem",
                  width: "8rem",
                  height: "8rem",
                  background: "rgba(var(--primary-rgb), 0.1)",
                  borderRadius: "9999px",
                  zIndex: -10,
                }}
              ></div>
            </motion.div>

            <motion.div
              variants={itemVariants}
              style={{
                gridColumn: isLargeScreen ? "span 7 / span 7" : undefined,
                display: "flex",
                flexDirection: "column",
                gap: "2rem",
              }}
            >
              <div style={{ position: "relative" }}>
                <div
                  style={{
                    position: "absolute",
                    left: "-2rem",
                    top: 0,
                    fontSize: "6rem",
                    color: "var(--secondary)",
                    opacity: 0.2,
                    fontFamily: "serif",
                  }}
                >
                  "
                </div>
                <p
                  style={{
                    fontSize: "1.125rem",
                    color: "var(--muted-foreground)",
                    paddingLeft: "1.5rem",
                    position: "relative",
                    zIndex: 10,
                  }}
                >
                  As a classification society, the founding member is better known as ClassOBS in history. We provide
                  rules for design of the vessels, their survey, and the issue of certificates of compliance.
                </p>
              </div>

              <p
                style={{
                  color: "var(--muted-foreground)",
                }}
              >
                In order to ensure the safety of the ships at sea, ClassOBS provides a full range of survey, auditing,
                and services, including vessel safety and statutory surveys, ISM, ISPS, and MLC certification, material
                and equipment certification, and occupational health and safety management systems in accordance with
                recognized standards.
              </p>

              <div style={{ position: "relative" }}>
                <div
                  style={{
                    position: "absolute",
                    left: "-2rem",
                    top: 0,
                    fontSize: "6rem",
                    color: "var(--secondary)",
                    opacity: 0.2,
                    fontFamily: "serif",
                  }}
                >
                  "
                </div>
                <p
                  style={{
                    fontSize: "1.25rem",
                    fontWeight: 500,
                    paddingLeft: "1.5rem",
                    position: "relative",
                    zIndex: 10,
                    background: "linear-gradient(to right, var(--primary), rgba(var(--primary-rgb), 0.8))",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  Our mission is to provide quality for life and property, of ship quality, sustainability, and
                  corporate responsibility for environmental protection comprise the foundation of our corporate
                  mission.
                </p>
              </div>

              <p
                style={{
                  color: "var(--muted-foreground)",
                }}
              >
                As a certified classification society organization, ClassOBS has a varied panel of experts, including
                naval architects, marine engineers, mechanical engineers, and specialists in electrical, electronic, and
                materials engineering, as well as other safety-related specializations. The Society's knowledge and
                skills meet our client's needs to respond to new regulations and changes that occur in a different way
                than traditional classification societies, which is why we are different from others through the
                client-first policy philosophy.
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
