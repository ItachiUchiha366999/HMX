"use client"

import React, { useEffect, useRef, useState, useCallback, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { gsap } from "gsap"
import { X } from "lucide-react"
import HexagonHUD from "./HexagonHUD"
import { TechStackHUD } from "./TechStackHUD"
import { servicesData } from "@/lib/services-data"

interface ServiceCard {
  id: number
  title: string
  subtitle: string
  description: string
  category: string
  year: string
  client: string
  services: string[]
  techStack: string[]
  details: string
  features: string[]
}

// Transform existing service data to ServiceFuture format
const services: ServiceCard[] = servicesData.map((service, index) => ({
  id: service.id,
  title: service.title,
  subtitle: service.subtitle,
  description: service.description,
  category: "DEVELOPMENT", // Default category
  year: "2024",
  client: "Various Clients",
  services: service.features.slice(0, 4), // Use first 4 features as services
  techStack: ["React", "Next.js", "TypeScript", "Node.js", "Tailwind CSS", "Framer Motion"], // Default tech stack
  details: service.details,
  features: service.features
}))

function HolographicModal({
  service,
  isOpen,
  onClose,
  cardBounds,
  isCardHovered,
}: {
  service: ServiceCard | null
  isOpen: boolean
  onClose: () => void
  cardBounds: DOMRect | null
  isCardHovered: boolean
}) {
  const modalRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const descriptionRef = useRef<HTMLParagraphElement>(null)
  const detailsRef = useRef<HTMLDivElement>(null)
  const servicesRef = useRef<HTMLDivElement>(null)
  const [modalBounds, setModalBounds] = useState<DOMRect | null>(null)

  useEffect(() => {
    if (isOpen && modalRef.current) {
      setTimeout(() => {
        const rect = modalRef.current?.getBoundingClientRect()
        if (rect) {
          setModalBounds(rect)
        }
      }, 100)
    }
  }, [isOpen])

  useEffect(() => {
    if (isOpen && service) {
      const tl = gsap.timeline()

      gsap.set(
        [titleRef.current, subtitleRef.current, descriptionRef.current, detailsRef.current, servicesRef.current],
        {
          opacity: 0,
          y: 50,
          scale: 0.8,
        },
      )

      tl.to(titleRef.current, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        ease: "power3.out",
      })
        .to(
          subtitleRef.current,
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.6,
            ease: "power3.out",
          },
          "-=0.4",
        )
        .to(
          descriptionRef.current,
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.6,
            ease: "power3.out",
          },
          "-=0.3",
        )
        .to(
          detailsRef.current,
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.5,
            ease: "power3.out",
          },
          "-=0.2",
        )
        .to(
          servicesRef.current,
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.5,
            ease: "power3.out",
          },
          "-=0.1",
        )

      gsap.to(titleRef.current, {
        textShadow: "0 0 10px #00ffff, 0 0 20px #00ffff, 0 0 30px #00ffff",
        duration: 0.1,
        repeat: 5,
        yoyo: true,
        delay: 1,
      })
    }
  }, [isOpen, service])

  const handleCloseClick = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()

    if (e.currentTarget.hasAttribute('data-animating')) return;
    e.currentTarget.setAttribute('data-animating', 'true');

    const modal = modalRef.current;
    if (modal) {
      modal.style.pointerEvents = 'none';
    }

    const closeTl = gsap.timeline({
      onComplete: () => {
        onClose();
        if (modal) {
          modal.style.pointerEvents = 'auto';
        }
        e.currentTarget.removeAttribute('data-animating');
      }
    });

    closeTl
      .to(servicesRef.current, {
        opacity: 0,
        y: 20,
        scale: 0.95,
        duration: 0.3,
        ease: "power2.in"
      }, 0)
      .to(
        detailsRef.current,
        {
          opacity: 0,
          y: 20,
          scale: 0.95,
          duration: 0.3,
          ease: "power2.in"
        },
        0.1
      )
      .to(
        descriptionRef.current,
        {
          opacity: 0,
          y: 20,
          scale: 0.95,
          duration: 0.3,
          ease: "power2.in"
        },
        0.2
      )
      .to(
        subtitleRef.current,
        {
          opacity: 0,
          y: 20,
          scale: 0.95,
          duration: 0.3,
          ease: "power2.in"
        },
        0.3
      )
      .to(
        titleRef.current,
        {
          opacity: 0,
          y: 20,
          scale: 0.95,
          duration: 0.4,
          ease: "power2.in"
        },
        0.4
      )
  }

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose()
    }
  }

  if (!service) return null

  const getConnectionPoints = () => {
    if (!cardBounds || !modalBounds) return []

    const viewportWidth = window.innerWidth
    const viewportHeight = window.innerHeight

    const cardCenterX = cardBounds.left + (cardBounds.width / 2)
    const cardCenterY = cardBounds.top + (cardBounds.height / 2)

    const corners = [
      { x: 0, y: 0 },
      { x: viewportWidth, y: 0 },
      { x: viewportWidth, y: viewportHeight },
      { x: 0, y: viewportHeight }
    ]

    return corners.map((corner, index) => ({
      from: { x: cardCenterX, y: cardCenterY },
      to: corner,
      delay: index * 0.1
    }))
  }

  const connections = getConnectionPoints()

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={modalRef}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{
            opacity: 1,
            transition: { duration: 0.3 }
          }}
          exit={{
            opacity: 0,
            transition: {
              duration: 0.3,
              delay: 0.8
            }
          }}
          onClick={handleBackdropClick}
        >
          {/* Backdrop with transparency to show starfield */}
          <div className="absolute inset-0 bg-black/20 backdrop-blur-xs overflow-hidden">
            {/* HUD elements */}
            <HexagonHUD
              width={300}
              height={window.innerHeight}
              position="left"
              isVisible={isOpen}
            />
            <HexagonHUD
              width={300}
              height={window.innerHeight}
              position="right"
              isVisible={isOpen}
            />
          </div>

          {/* Connection lines */}
          {cardBounds && modalBounds && connections.length > 0 && (
            <svg className="absolute inset-0 pointer-events-none z-10" width="100%" height="100%">
              <defs>
                <linearGradient id="holographicGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#00f7ff" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#00a2ff" stopOpacity="0.8" />
                </linearGradient>

                <filter id="glow" x="-150%" y="-150%" width="400%" height="400%">
                  <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="blur1" />
                  <feGaussianBlur in="SourceGraphic" stdDeviation="16" result="blur2" />

                  <feComponentTransfer in="blur1" result="blur1fade">
                    <feFuncA type="linear" slope="0.4" />
                  </feComponentTransfer>
                  <feComponentTransfer in="blur2" result="blur2fade">
                    <feFuncA type="linear" slope="0.3" />
                  </feComponentTransfer>

                  <feMerge>
                    <feMergeNode in="blur2fade" />
                    <feMergeNode in="blur1fade" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {connections.map((connection, index) => (
                <motion.g key={index}>
                  <motion.line
                    x1={connection.from.x}
                    y1={connection.from.y}
                    x2={isOpen ? connection.to.x : connection.from.x}
                    y2={isOpen ? connection.to.y : connection.from.y}
                    stroke="url(#holographicGradient)"
                    strokeWidth="0.4"
                    strokeLinecap="round"
                    filter="url(#glow)"
                    initial={false}
                    animate={{
                      x2: isOpen ? connection.to.x : connection.from.x,
                      y2: isOpen ? connection.to.y : connection.from.y,
                      opacity: isOpen ? 0.7 : 0,
                    }}
                    transition={{
                      x2: {
                        duration: 0.6,
                        delay: isOpen ? 0.4 + (index * 0.1) : 0,
                        ease: isOpen ? "easeOut" : "easeIn"
                      },
                      y2: {
                        duration: 0.6,
                        delay: isOpen ? 0.4 + (index * 0.1) : 0,
                        ease: isOpen ? "easeOut" : "easeIn"
                      },
                      opacity: {
                        duration: 0.4,
                        delay: isOpen ? 0.4 + (index * 0.1) : 0,
                        ease: "easeInOut"
                      }
                    }}
                  />
                </motion.g>
              ))}
            </svg>
          )}

          {/* Tech Stack HUD */}
          <TechStackHUD
            techStack={service?.techStack || []}
            isVisible={isOpen}
            color="#00f0ff"
          />

          {/* Holographic Panel */}
          <motion.div
            className="relative w-[750px] h-[525px] rounded-3xl overflow-hidden"
            initial="hidden"
            animate={isOpen ? "visible" : "exit"}
            variants={{
              hidden: {
                scale: 0.8,
                opacity: 0,
                rotateY: 45,
                z: -1000,
                transition: { duration: 0 }
              },
              visible: {
                scale: 1,
                opacity: 1,
                rotateY: 0,
                z: 0,
                transition: {
                  duration: 0.8,
                  ease: [0.16, 1, 0.3, 1],
                  when: "beforeChildren",
                  staggerChildren: 0.1
                }
              },
              exit: {
                scale: 0.8,
                opacity: 0,
                rotateY: -45,
                z: -1000,
                transition: {
                  duration: 0.6,
                  ease: [0.6, 0.04, 0.98, 0.34],
                  when: "afterChildren",
                  staggerChildren: 0.05,
                  staggerDirection: -1
                }
              }
            }}
            onClick={(e) => e.stopPropagation()}
            style={{
              transformStyle: "preserve-3d",
              transformPerspective: 1000,
            }}
          >
            {/* Main panel background with transparency */}
            <div
              className="absolute inset-0 rounded-3xl"
              style={{
                background: `
                  linear-gradient(135deg,
                    rgba(0, 255, 255, 0.15) 0%,
                    rgba(0, 150, 255, 0.1) 50%,
                    rgba(0, 255, 255, 0.15) 100%
                  )
                `,
                backdropFilter: "blur(20px)",
                border: "1px solid rgba(0, 255, 255, 0.3)",
                boxShadow: `
                  0 0 50px rgba(0, 255, 255, 0.3),
                  inset 0 0 50px rgba(0, 255, 255, 0.1),
                  0 0 100px rgba(0, 255, 255, 0.2)
                `,
              }}
            />

            {/* Holographic scan lines */}
            <motion.div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: `
                  repeating-linear-gradient(
                    0deg,
                    transparent,
                    transparent 2px,
                    rgba(0, 255, 255, 0.03) 2px,
                    rgba(0, 255, 255, 0.03) 4px
                  )
                `,
              }}
              animate={{
                backgroundPosition: ["0px 0px", "0px 20px"],
              }}
              transition={{
                duration: 2,
                repeat: Number.POSITIVE_INFINITY,
                ease: "linear",
              }}
            />

            {/* Close button */}
            <button
              onClick={handleCloseClick}
              className="absolute top-6 right-6 z-20 p-3 rounded-full backdrop-blur-sm text-cyan-300 hover:text-cyan-100 hover:bg-cyan-500/10 transition-all duration-300 cursor-pointer"
              style={{
                background: "rgba(0, 255, 255, 0.05)",
                border: "1px solid rgba(0, 255, 255, 0.3)",
                boxShadow: "0 0 20px rgba(0, 255, 255, 0.2)",
              }}
            >
              <X size={20} />
            </button>

            {/* Content Layout with 3D text */}
            <div
              className="relative z-10 h-full flex flex-col justify-center overflow-hidden"
              style={{ padding: "15px", transformStyle: "preserve-3d" }}
            >
              {/* Header Section */}
              <div className="text-center mb-4">
                <motion.div
                  ref={subtitleRef}
                  className="mb-2 break-words"
                  style={{
                    fontFamily: "'Courier New', 'Monaco', 'Menlo', monospace",
                    fontSize: "8px",
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: "#00ffff",
                    textShadow: `
                      0 0 10px rgba(0, 255, 255, 0.8),
                      2px 2px 0px rgba(0, 150, 255, 0.5),
                      4px 4px 0px rgba(0, 100, 255, 0.3)
                    `,
                    wordWrap: "break-word",
                    transform: "translateZ(20px)",
                  }}
                >
                  {">>>"} {service.subtitle} {"<<<"}
                </motion.div>

                <motion.h2
                  ref={titleRef}
                  className="mb-3 break-words"
                  style={{
                    fontFamily: "'Courier New', 'Monaco', 'Menlo', monospace",
                    fontSize: "20px",
                    fontWeight: "900",
                    letterSpacing: "0.05em",
                    textTransform: "uppercase",
                    color: "#ffffff",
                    textShadow: `
                      0 0 15px rgba(255, 255, 255, 0.8),
                      0 0 30px rgba(0, 255, 255, 0.5),
                      3px 3px 0px rgba(0, 200, 255, 0.6),
                      6px 6px 0px rgba(0, 150, 255, 0.4),
                      9px 9px 0px rgba(0, 100, 255, 0.2)
                    `,
                    lineHeight: "1.1",
                    wordWrap: "break-word",
                    overflowWrap: "break-word",
                    transform: "translateZ(40px)",
                  }}
                >
                  {service.title}
                </motion.h2>

                <motion.div
                  className="inline-block px-4 py-2 rounded-full backdrop-blur-sm border"
                  style={{
                    background: "rgba(0, 255, 255, 0.08)",
                    border: "1px solid rgba(0, 255, 255, 0.4)",
                    boxShadow: "0 0 20px rgba(0, 255, 255, 0.3), inset 0 0 20px rgba(0, 255, 255, 0.1)",
                    fontFamily: "'Courier New', 'Monaco', 'Menlo', monospace",
                    fontSize: "9px",
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: "#00ffff",
                    textShadow: `
                      0 0 10px rgba(0, 255, 255, 1),
                      1px 1px 0px rgba(0, 200, 255, 0.8),
                      2px 2px 0px rgba(0, 150, 255, 0.6)
                    `,
                    transform: "translateZ(30px)",
                  }}
                >
                  {"["}
                  {service.category}
                  {"]"}
                </motion.div>
              </div>

              {/* Description */}
              <motion.div
                ref={descriptionRef}
                className="text-center mb-5"
                style={{
                  fontFamily: "'Courier New', 'Monaco', 'Menlo', monospace",
                  fontSize: "12px",
                  letterSpacing: "0.03em",
                  lineHeight: "1.4",
                  color: "#ffffff",
                  textShadow: `
                    0 0 10px rgba(255, 255, 255, 0.8),
                    1px 1px 0px rgba(200, 200, 255, 0.6),
                    2px 2px 0px rgba(150, 150, 255, 0.4)
                  `,
                  transform: "translateZ(25px)",
                }}
              >
                {"// "}
                {service.description}
              </motion.div>

              {/* Details Grid */}
              <motion.div ref={detailsRef} className="grid grid-cols-2 gap-4 mb-3">
                <div className="text-center">
                  <div
                    style={{
                      fontFamily: "'Courier New', 'Monaco', 'Menlo', monospace",
                      fontSize: "7px",
                      letterSpacing: "0.3em",
                      textTransform: "uppercase",
                      color: "#00ffff",
                      marginBottom: "4px",
                      textShadow: `
                        0 0 8px rgba(0, 255, 255, 0.8),
                        1px 1px 0px rgba(0, 200, 255, 0.6)
                      `,
                      transform: "translateZ(15px)",
                    }}
                  >
                    {"<"} FOCUS_AREA {"/>"}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Courier New', 'Monaco', 'Menlo', monospace",
                      fontSize: "10px",
                      letterSpacing: "0.05em",
                      color: "#ffffff",
                      textShadow: `
                        0 0 8px rgba(255, 255, 255, 0.8),
                        1px 1px 0px rgba(200, 200, 255, 0.5)
                      `,
                      transform: "translateZ(20px)",
                    }}
                  >
                    {service.client}
                  </div>
                </div>
                <div className="text-center">
                  <div
                    style={{
                      fontFamily: "'Courier New', 'Monaco', 'Menlo', monospace",
                      fontSize: "7px",
                      letterSpacing: "0.3em",
                      textTransform: "uppercase",
                      color: "#00ffff",
                      marginBottom: "4px",
                      textShadow: `
                        0 0 8px rgba(0, 255, 255, 0.8),
                        1px 1px 0px rgba(0, 200, 255, 0.6)
                      `,
                      transform: "translateZ(15px)",
                    }}
                  >
                    {"<"} TYPE {"/>"}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Courier New', 'Monaco', 'Menlo', monospace",
                      fontSize: "10px",
                      letterSpacing: "0.05em",
                      color: "#ffffff",
                      textShadow: `
                        0 0 8px rgba(255, 255, 255, 0.8),
                        1px 1px 0px rgba(200, 200, 255, 0.5)
                      `,
                      transform: "translateZ(20px)",
                    }}
                  >
                    {service.category}
                  </div>
                </div>
              </motion.div>

              {/* Services */}
              <motion.div ref={servicesRef} className="text-center space-y-3">
                <div
                  style={{
                    fontFamily: "'Courier New', 'Monaco', 'Menlo', monospace",
                    fontSize: "7px",
                    letterSpacing: "0.3em",
                    textTransform: "uppercase",
                    color: "#00ffff",
                    textShadow: `
                      0 0 8px rgba(0, 255, 255, 0.8),
                      1px 1px 0px rgba(0, 200, 255, 0.6)
                    `,
                    transform: "translateZ(15px)",
                  }}
                >
                  {"<"} EXPERTISE_ARRAY {"/>"}
                </div>
                <div className="flex flex-wrap justify-center gap-2">
                  {service.services.map((serviceItem, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 backdrop-blur-sm border rounded-full"
                      style={{
                        background: "rgba(0, 255, 255, 0.08)",
                        border: "1px solid rgba(0, 255, 255, 0.3)",
                        boxShadow: "0 0 15px rgba(0, 255, 255, 0.2)",
                        fontFamily: "'Courier New', 'Monaco', 'Menlo', monospace",
                        fontSize: "8px",
                        letterSpacing: "0.1em",
                        color: "#00ffff",
                        textShadow: `
                          0 0 8px rgba(0, 255, 255, 1),
                          1px 1px 0px rgba(0, 200, 255, 0.7)
                        `,
                        textTransform: "uppercase",
                        transform: "translateZ(10px)",
                      }}
                    >
                      {"["}
                      {serviceItem}
                      {"]"}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// Particle Field Component with transparent background
const ParticleField = React.memo(({ intensity = 1, intensityMultiplier = 1 }: { intensity?: number, intensityMultiplier?: number }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mouseRef = useRef({ x: 0, y: 0 })
  const animationFrameRef = useRef<number>()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resizeCanvas()

    const particles: Array<{
      x: number
      y: number
      vx: number
      vy: number
      size: number
      opacity: number
      baseOpacity: number
      glowIntensity: number
      hue: number
    }> = []

    // Reduced particle count for better performance over starfield
    for (let i = 0; i < 50; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        size: (Math.random() * 2 + 1) * 0.5,
        opacity: Math.random() * 0.3 + 0.1, // Reduced opacity
        baseOpacity: Math.random() * 0.3 + 0.1,
        glowIntensity: 0,
        hue: Math.random() * 60 + 180,
      })
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY }
    }

    function drawDiamond(ctx: CanvasRenderingContext2D, x: number, y: number, size: number) {
      ctx.beginPath()
      ctx.moveTo(x, y - size)
      ctx.lineTo(x + size, y)
      ctx.lineTo(x, y + size)
      ctx.lineTo(x - size, y)
      ctx.closePath()
    }

    function animate() {
      if (!ctx || !canvas) return

      // Clear with transparent background
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particles.forEach((particle, i) => {
        particle.x += particle.vx
        particle.y += particle.vy

        if (particle.x < 0) particle.x = canvas.width
        if (particle.x > canvas.width) particle.x = 0
        if (particle.y < 0) particle.y = canvas.height
        if (particle.y > canvas.height) particle.y = 0

        particle.glowIntensity = 0
        particle.opacity = particle.baseOpacity

        const mouseDistance = Math.sqrt(
          Math.pow(particle.x - mouseRef.current.x, 2) + Math.pow(particle.y - mouseRef.current.y, 2),
        )

        if (mouseDistance < 100) {
          particle.glowIntensity = Math.max(particle.glowIntensity, (100 - mouseDistance) / 100) * 0.4
          particle.opacity = Math.min(0.8, particle.baseOpacity + particle.glowIntensity * 0.4)
        }

        particles.forEach((otherParticle, j) => {
          if (i !== j) {
            const distance = Math.sqrt(
              Math.pow(particle.x - otherParticle.x, 2) + Math.pow(particle.y - otherParticle.y, 2),
            )

            if (distance < 80) {
              const intensity = (80 - distance) / 80
              particle.glowIntensity = Math.max(particle.glowIntensity, intensity * 0.3)
              particle.opacity = Math.min(0.8, particle.baseOpacity + intensity * 0.2)

              if (distance < 80) {
                ctx.beginPath()
                ctx.moveTo(particle.x, particle.y)
                ctx.lineTo(otherParticle.x, otherParticle.y)
                ctx.strokeStyle = `hsla(${particle.hue}, 85%, 70%, ${Math.min(0.6, intensity * 0.2)})`
                ctx.lineWidth = intensity * 1.5
                ctx.shadowColor = `hsla(${particle.hue}, 85%, 70%, ${intensity * 0.3})`
                ctx.shadowBlur = 2
                ctx.stroke()
                ctx.shadowBlur = 0
              }
            }
          }
        })

        const baseGlow = particle.glowIntensity * (1 + (intensity - 1) * 0.5) * intensityMultiplier
        const glowSize = particle.size + baseGlow * 8.0

        if (baseGlow > 0) {
          const glowHue = (particle.hue + (intensity - 1) * 10) % 360
          ctx.shadowColor = `hsl(${glowHue}, 85%, 70%)`
          ctx.shadowBlur = glowSize * (1 + (intensity - 1) * 0.5) * intensityMultiplier
          ctx.fillStyle = `hsla(${glowHue}, 85%, 70%, ${baseGlow * 0.2 * intensity})`
          drawDiamond(ctx, particle.x, particle.y, glowSize)
          ctx.fill()
        }

        const particleHue = (particle.hue + (intensity - 1) * 5) % 360
        ctx.shadowColor = `hsl(${particleHue}, 85%, 75%)`
        ctx.shadowBlur = particle.size * (1.3 + (intensity - 1) * 0.7)
        ctx.fillStyle = `hsla(${particleHue}, 85%, 75%, ${Math.min(0.8, particle.opacity * intensity * 0.8)})`
        drawDiamond(ctx, particle.x, particle.y, particle.size)
        ctx.fill()

        ctx.shadowBlur = 0
      })

      animationFrameRef.current = requestAnimationFrame(animate)
    }

    animate()

    window.addEventListener("resize", resizeCanvas)
    window.addEventListener("mousemove", handleMouseMove)

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
      window.removeEventListener("resize", resizeCanvas)
      window.removeEventListener("mousemove", handleMouseMove)
    }
  }, [intensity, intensityMultiplier])

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-1" />
})
ParticleField.displayName = 'ParticleField'

function NavigationSidebar({ onCardClick }: { onCardClick: (index: number) => void }) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="fixed left-4 top-1/2 -translate-y-1/2 z-30 space-y-3 bg-black/20 backdrop-blur-sm rounded-2xl p-4 border border-white/10">
      {services.map((service, index) => (
        <motion.button
          key={service.id}
          onClick={() => {
            onCardClick(index);
            setActiveIndex(index);
          }}
          className={`block text-left cursor-pointer text-xs font-light tracking-wider transition-all duration-300 group w-full ${
            activeIndex === index
              ? 'text-cyan-300'
              : 'text-white/70 hover:text-white'
          }`}
          initial={{ opacity: 0, x: -20 }}
          animate={{
            opacity: 1,
            x: 0,
            scale: activeIndex === index ? 1.03 : 1
          }}
          transition={{
            delay: index * 0.1,
            type: 'spring',
            stiffness: 300,
            damping: 20
          }}
          whileHover={{
            x: 5,
            scale: 1.02,
            transition: { type: 'spring', stiffness: 400, damping: 10 }
          }}
        >
          <div className="flex items-center space-x-2">
            <motion.div
              className={`w-1.5 h-1.5 transform rotate-45 flex-shrink-0 ${
                activeIndex === index
                  ? 'bg-cyan-400 shadow-[0_0_8px_2px_rgba(0,255,255,0.6)]'
                  : 'bg-white/30 group-hover:bg-cyan-400'
              }`}
              animate={{
                scale: activeIndex === index ? [1, 1.2, 1] : 1,
              }}
              transition={{
                duration: 2,
                repeat: activeIndex === index ? Infinity : 0,
                ease: 'easeInOut',
              }}
            />
            <span className="text-left leading-tight relative">
              {service.title}
              {activeIndex === index && (
                <motion.span
                  className="absolute left-0 bottom-0 w-full h-px bg-gradient-to-r from-cyan-400/80 to-transparent"
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 0.6, ease: 'easeInOut' }}
                />
              )}
            </span>
          </div>
        </motion.button>
      ))}
    </div>
  )
}

export default function ServicesFuture() {
  const [selectedService, setSelectedService] = useState<ServiceCard | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [cardBounds, setCardBounds] = useState<DOMRect | null>(null)
  const [isCardHovered, setIsCardHovered] = useState(false)
  const [particleIntensity, setParticleIntensity] = useState(1)
  const [isLoading, setIsLoading] = useState(true)

  const [progress, setProgress] = useState(50)
  const [active, setActive] = useState(0)
  const [isDown, setIsDown] = useState(false)
  const [startX, setStartX] = useState(0)
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 })

  const cardRefs = useRef<Array<HTMLDivElement | null>>([])
  const carouselItemsRef = useRef<HTMLDivElement[]>([])

  const speedWheel = 0.02
  const speedDrag = -0.15

  const getZindex = useCallback((array: any[], index: number) =>
    array.map((_, i) => (index === i) ? array.length : array.length - Math.abs(index - i))
  , [])

  const zIndexMap = useMemo(() =>
    getZindex(services, active), [active, getZindex]
  )

  const displayItems = useCallback((item: HTMLDivElement, index: number, active: number) => {
    const zIndex = zIndexMap[index]
    item.style.setProperty('--zIndex', zIndex.toString())
    item.style.setProperty('--active', ((index - active) / services.length).toString())
  }, [zIndexMap])

  const animate = useCallback(() => {
    const clampedProgress = Math.max(0, Math.min(progress, 100))
    const newActive = Math.floor(clampedProgress / 100 * (services.length - 1))
    setActive(newActive)

    carouselItemsRef.current.forEach((item, index) => {
      if (item) displayItems(item, index, newActive)
    })
  }, [progress, displayItems, services.length])

  useEffect(() => {
    animate()
  }, [animate])

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 500)

    return () => clearTimeout(timer)
  }, [])

  const handleWheel = useCallback((e: WheelEvent) => {
    e.preventDefault()

    const normalizedDelta = Math.sign(e.deltaY) * Math.min(Math.abs(e.deltaY), 100)
    const wheelProgress = normalizedDelta * speedWheel

    setProgress(prev => {
      const newProgress = prev + wheelProgress
      return Math.max(0, Math.min(newProgress, 100))
    })
  }, [speedWheel])

  const handleMouseMove = useCallback((e: MouseEvent | TouchEvent) => {
    if (e.type === 'mousemove') {
      const mouseEvent = e as MouseEvent
      setCursorPos({ x: mouseEvent.clientX, y: mouseEvent.clientY })
    }

    if (!isDown) return

    const clientX = e.type.includes('touch')
      ? (e as TouchEvent).touches[0].clientX
      : (e as MouseEvent).clientX

    const mouseProgress = (clientX - startX) * speedDrag
    setProgress(prev => prev + mouseProgress)
    setStartX(clientX)
  }, [isDown, startX, speedDrag])

  const handleMouseDown = useCallback((e: MouseEvent | TouchEvent) => {
    setIsDown(true)
    const clientX = e.type.includes('touch')
      ? (e as TouchEvent).touches[0].clientX
      : (e as MouseEvent).clientX
    setStartX(clientX)
  }, [])

  const handleMouseUp = useCallback(() => {
    setIsDown(false)
  }, [])

  useEffect(() => {
    const handleWheelEvent = (e: WheelEvent) => handleWheel(e)
    const handleMouseMoveEvent = (e: MouseEvent) => handleMouseMove(e)
    const handleMouseDownEvent = (e: MouseEvent) => handleMouseDown(e)
    const handleMouseUpEvent = () => handleMouseUp()
    const handleTouchStartEvent = (e: TouchEvent) => handleMouseDown(e)
    const handleTouchMoveEvent = (e: TouchEvent) => handleMouseMove(e)
    const handleTouchEndEvent = () => handleMouseUp()

    document.addEventListener('wheel', handleWheelEvent, { passive: false })
    document.addEventListener('mousedown', handleMouseDownEvent)
    document.addEventListener('mousemove', handleMouseMoveEvent)
    document.addEventListener('mouseup', handleMouseUpEvent)
    document.addEventListener('touchstart', handleTouchStartEvent)
    document.addEventListener('touchmove', handleTouchMoveEvent)
    document.addEventListener('touchend', handleTouchEndEvent)

    return () => {
      document.removeEventListener('wheel', handleWheelEvent)
      document.removeEventListener('mousedown', handleMouseDownEvent)
      document.removeEventListener('mousemove', handleMouseMoveEvent)
      document.removeEventListener('mouseup', handleMouseUpEvent)
      document.removeEventListener('touchstart', handleTouchStartEvent)
      document.removeEventListener('touchmove', handleTouchMoveEvent)
      document.removeEventListener('touchend', handleTouchEndEvent)
    }
  }, [handleWheel, handleMouseMove, handleMouseDown, handleMouseUp])

  const playSound = useCallback((reverse = false) => {
    try {
      const audio = new Audio('/click.mp3')
      audio.volume = 0.5
      audio.play().catch(error => console.log('Audio play failed:', error))
    } catch (error) {
      console.log('Audio creation failed:', error)
    }
  }, [])

  const handleCardClick = (service: ServiceCard, index: number) => {
    setSelectedService(service)
    setIsModalOpen(true)
    setParticleIntensity(1.8)
    playSound()

    const card = carouselItemsRef.current[index]
    if (card) {
      setCardBounds(card.getBoundingClientRect())
    }
  }

  const closeModal = () => {
    setParticleIntensity(1)
    playSound(true)
    setIsModalOpen(false)
    setTimeout(() => {
      setSelectedService(null)
      setCardBounds(null)
    }, 1000)
  }

  const handleNavigationClick = (index: number) => {
    const targetProgress = (index / (services.length - 1)) * 100
    setProgress(targetProgress)
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-transparent">
        <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    )
  }

  return (
    <div className="carousel-container relative min-h-screen overflow-hidden bg-transparent">
      <ParticleField intensity={1.5} intensityMultiplier={particleIntensity} />

      <NavigationSidebar onCardClick={handleNavigationClick} />

      {/* Carousel */}
      <div className="carousel relative z-10 h-screen overflow-hidden pointer-events-none">
        {services.map((service, index) => (
          <div
            key={service.id}
            ref={el => {
              if (el) {
                carouselItemsRef.current[index] = el
                cardRefs.current[index] = el
              }
            }}
            className="carousel-item sci-fi-card"
            style={{
              '--items': services.length,
            } as React.CSSProperties}
            onClick={() => handleCardClick(service, index)}
          >
            <div className="carousel-box relative cursor-pointer" style={{ pointerEvents: 'auto' }}>
              {/* Gradient background with transparency */}
              <div className="absolute inset-0 bg-gradient-to-br from-gray-900/80 via-gray-800/80 to-gray-900/80 rounded-2xl backdrop-blur-md" />

              {/* Holographic overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-blue-500/10 pointer-events-none rounded-2xl" />

              {/* Globe with enhanced effects - Only for active card */}
              <div className={`absolute inset-0 flex items-center justify-center pointer-events-none transition-opacity duration-500 ${
                active === index ? 'opacity-100' : 'opacity-0'
              }`}>
                <div className="globe-container relative">
                  <div className="globe-image-wrapper">
                    <img
                      src="/globe.png"
                      alt=""
                      className="globe-image"
                      style={{
                        width: '120%',
                        height: '120%',
                        animation: 'spin-slow 20s linear infinite',
                        animationDirection: 'normal',
                        objectFit: 'contain',
                        filter: 'drop-shadow(0 0 30px rgba(0, 210, 255, 0.3))',
                      }}
                    />
                  </div>

                  <div className="absolute inset-0"
                    style={{
                      background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0, 210, 255, 0.2) 60%, rgba(0, 150, 255, 0.1) 80%, transparent 90%)',
                      filter: 'blur(12px)',
                      opacity: 0.8,
                      zIndex: -1,
                      width: '140%',
                      height: '140%',
                      margin: '-20%',
                      borderRadius: '50%',
                      animation: 'pulse 4s ease-in-out infinite alternate'
                    }}
                  />
                </div>
              </div>

              {/* Sci-fi scan lines */}
              <div className="absolute inset-0 pointer-events-none opacity-30 rounded-2xl" style={{
                background: `repeating-linear-gradient(
                  0deg,
                  transparent,
                  transparent 2px,
                  rgba(0, 255, 255, 0.1) 2px,
                  rgba(0, 255, 255, 0.1) 4px
                )`,
                borderRadius: '16px'
              }} />

              {/* Content */}
              <div className="relative z-10 h-full flex flex-col justify-between p-6">
                {/* Header */}
                <div className="flex justify-between items-start">
                  <div className="num text-cyan-400 font-mono text-4xl font-bold opacity-80 text-shadow-cyan">
                    {String(index + 1).padStart(2, '0')}
                  </div>
                  <div className="px-3 py-1 bg-cyan-500/20 backdrop-blur-sm border border-cyan-400/30 rounded-full">
                    <span className="text-xs text-cyan-300 font-mono tracking-wider uppercase">
                      {service.category}
                    </span>
                  </div>
                </div>

                {/* Bottom content */}
                <div className="space-y-3">
                  <div className="text-xs text-cyan-300/80 font-mono tracking-widest uppercase">
                    {service.subtitle}
                  </div>

                  <div className="title text-white font-bold text-xl tracking-tight text-shadow-white">
                    {service.title}
                  </div>

                  <div className="text-sm text-white/80 leading-relaxed">
                    {service.description.substring(0, 120)}...
                  </div>
                </div>
              </div>

              {/* Clean holographic border effect */}
              <div className="absolute inset-0 border border-cyan-400/20 rounded-2xl pointer-events-none" style={{
                borderRadius: '16px',
                boxShadow: 'inset 0 0 0 1px rgba(0, 255, 255, 0.1)'
              }} />
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      <HolographicModal
        service={selectedService}
        isOpen={isModalOpen}
        onClose={closeModal}
        cardBounds={cardBounds}
        isCardHovered={isCardHovered}
      />

      {/* Custom cursor */}
      <div
        className="cursor fixed top-0 left-0 w-10 h-10 border border-white/20 rounded-full pointer-events-none z-50 hidden md:block"
        style={{
          transform: `translate(${cursorPos.x - 20}px, ${cursorPos.y - 20}px)`,
          transition: 'transform 0.1s ease-out'
        }}
      />

      {/* Scroll indicator */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 text-white/40 text-sm z-30">
        Scroll or drag to explore services • Click to view details
      </div>

      <style jsx global>{`
        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes pulse {
          0% {
            opacity: 0.6;
            transform: scale(0.95);
          }
          100% {
            opacity: 0.9;
            transform: scale(1.05);
          }
        }

        .globe-container {
          perspective: 1000px;
          transform-style: preserve-3d;
          transition: all 0.5s ease;
          pointer-events: none;
          position: relative;
          width: 120%;
          height: 120%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .globe-image-wrapper {
          position: relative;
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .globe-image {
          transition: all 0.5s ease;
          transform-origin: center center;
          position: relative;
          z-index: 1;
        }

        .carousel-item:hover .globe-image {
          transform: scale(1.1) rotateX(15deg);
        }

        .carousel-container {
          font-family: 'Courier New', monospace;
        }

        .carousel {
          perspective: 1000px;
        }

        .carousel-item {
          --items: 7;
          --width: clamp(200px, 35vw, 400px);
          --height: clamp(280px, 45vw, 560px);
          --x: calc(var(--active) * 800%);
          --y: calc(var(--active) * 150%);
          --rot: calc(var(--active) * 100deg);
          --opacity: calc(var(--zIndex) / var(--items) * 2.5 - 1);

          position: absolute;
          z-index: var(--zIndex);
          width: var(--width);
          height: var(--height);
          margin: calc(var(--height) * -0.5) 0 0 calc(var(--width) * -0.5);
          border-radius: 16px;
          -webkit-border-radius: 16px;
          -moz-border-radius: 16px;
          top: 50%;
          left: 50%;
          transform-origin: 0% 100%;
          transform: translate(var(--x), var(--y)) rotate(var(--rot));
          transition: transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94);
          pointer-events: none;
          will-change: transform;
          backface-visibility: hidden;
          transform-style: preserve-3d;
          overflow: hidden;
          -webkit-backface-visibility: hidden;
          -webkit-transform: translateZ(0);
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
          box-shadow:
            0 0 20px rgba(0, 255, 255, 0.15),
            0 8px 32px rgba(0, 0, 0, 0.4),
            inset 0 0 0 1px rgba(255, 255, 255, 0.05);
          outline: none;
          isolation: isolate;
        }

        .carousel-item:hover {
          transform: translate(var(--x), var(--y)) rotate(var(--rot)) scale(1.03);
          box-shadow:
            0 0 25px rgba(0, 255, 255, 0.3),
            0 10px 40px rgba(0, 0, 0, 0.5);
        }

        .carousel-box {
          width: 100%;
          height: 100%;
          transition: opacity 0.8s cubic-bezier(0, 0.02, 0, 1);
          opacity: var(--opacity);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border-radius: inherit;
          -webkit-border-radius: inherit;
          -moz-border-radius: inherit;
        }

        .text-shadow-cyan {
          text-shadow: 0 0 10px rgba(0, 255, 255, 0.8);
        }

        .text-shadow-white {
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
        }

        @media (max-width: 768px) {
          .carousel-item {
            --width: clamp(150px, 45vw, 280px);
            --height: clamp(200px, 60vw, 400px);
            --x: calc(var(--active) * 500%);
            --y: calc(var(--active) * 120%);
            --rot: calc(var(--active) * 70deg);
          }
        }
      `}</style>
    </div>
  )
}