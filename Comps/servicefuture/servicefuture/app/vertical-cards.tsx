"use client"

import React, { useEffect, useRef, useState, useCallback, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { gsap } from "gsap"
import { X } from "lucide-react"
import HexagonHUD from "./components/HexagonHUD"
import { TechStackHUD } from "./components/TechStackHUD"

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
}

const services: ServiceCard[] = [
  {
    id: 1,
    title: "WEB DEVELOPMENT",
    subtitle: "DIGITAL EXCELLENCE",
    description:
      "Crafting responsive, high-performance websites and web applications that deliver exceptional user experiences and drive business growth.",
    category: "DEVELOPMENT",
    year: "2024",
    client: "Various Clients",
    services: ["Frontend Development", "Backend Development", "Full-Stack Solutions", "E-commerce Platforms"],
    techStack: ["React", "Next.js", "TypeScript", "Node.js", "GraphQL", "Tailwind CSS"],
  },
  {
    id: 2,
    title: "AI BUSINESS SOLUTIONS",
    subtitle: "INTELLIGENT AUTOMATION",
    description:
      "Implementing cutting-edge AI technologies to automate processes, enhance decision-making, and unlock new business opportunities.",
    category: "ARTIFICIAL INTELLIGENCE",
    year: "2024",
    client: "Enterprise Clients",
    services: ["Machine Learning", "Natural Language Processing", "Computer Vision", "Predictive Analytics"],
    techStack: ["TensorFlow", "PyTorch", "Keras", "Scikit-learn", "NLTK", "spaCy"],
  },
  {
    id: 3,
    title: "BUSINESS ANALYTICS",
    subtitle: "DATA-DRIVEN INSIGHTS",
    description:
      "Transforming raw data into actionable insights through advanced analytics, visualization, and business intelligence solutions.",
    category: "ANALYTICS",
    year: "2024",
    client: "Data-Driven Companies",
    services: ["Data Visualization", "Business Intelligence", "Statistical Analysis", "Performance Metrics"],
    techStack: ["Tableau", "Power BI", "D3.js", "Matplotlib", "Seaborn", "Pandas"],
  },
  {
    id: 4,
    title: "SOCIAL MEDIA MARKETING",
    subtitle: "DIGITAL ENGAGEMENT",
    description:
      "Building powerful social media strategies that amplify your brand presence, engage audiences, and drive meaningful conversions.",
    category: "MARKETING",
    year: "2024",
    client: "Brands & Businesses",
    services: ["Content Strategy", "Social Media Management", "Influencer Marketing", "Paid Advertising"],
    techStack: ["Facebook Ads", "Instagram Ads", "Twitter Ads", "LinkedIn Ads", "Hootsuite", "Buffer"],
  },
  {
    id: 5,
    title: "EVENT MANAGEMENT",
    subtitle: "SEAMLESS EXPERIENCES",
    description:
      "Orchestrating memorable events from concept to execution with comprehensive planning, coordination, and digital solutions.",
    category: "EVENTS",
    year: "2024",
    client: "Event Organizers",
    services: ["Event Planning", "Digital Registration", "Live Streaming", "Event Analytics"],
    techStack: ["Eventbrite", "Bizzabo", "Whova", "Slido", "Zoom", "Google Meet"],
  },
  {
    id: 6,
    title: "APP DEVELOPMENT",
    subtitle: "MOBILE INNOVATION",
    description:
      "Creating intuitive mobile applications for iOS and Android that engage users and deliver seamless experiences across all devices.",
    category: "MOBILE",
    year: "2024",
    client: "Startups & Enterprises",
    services: ["iOS Development", "Android Development", "Cross-Platform Apps", "UI/UX Design"],
    techStack: ["React Native", "Flutter", "Xamarin", "Ionic", "Swift", "Kotlin"],
  },
  {
    id: 7,
    title: "GAME DEVELOPMENT",
    subtitle: "INTERACTIVE ENTERTAINMENT",
    description:
      "Developing engaging games and interactive experiences that captivate audiences across multiple platforms and devices.",
    category: "GAMING",
    year: "2024",
    client: "Gaming Studios",
    services: ["Game Design", "Unity Development", "Mobile Games", "VR/AR Experiences"],
    techStack: ["Unity", "Unreal Engine", "C#", "Java", "C++", "JavaScript"],
  },
]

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
  const [hudSize, setHudSize] = useState({ width: 0, height: 0 })

  useEffect(() => {
    if (isOpen && modalRef.current) {
      // Wait for the modal to be positioned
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

      // Reset positions
      gsap.set(
        [titleRef.current, subtitleRef.current, descriptionRef.current, detailsRef.current, servicesRef.current],
        {
          opacity: 0,
          y: 50,
          scale: 0.8,
        },
      )

      // Animate in sequence with holographic effects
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

      // Holographic glitch effect on title
      gsap.to(titleRef.current, {
        textShadow: "0 0 10px #00ffff, 0 0 20px #00ffff, 0 0 30px #00ffff",
        duration: 0.1,
        repeat: 5,
        yoyo: true,
        delay: 1,
      })
    }
  }, [isOpen, service])

  // Handle close button click with animation
  const handleCloseClick = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    
    // Prevent multiple clicks
    if (e.currentTarget.hasAttribute('data-animating')) return;
    e.currentTarget.setAttribute('data-animating', 'true');
    
    // Disable pointer events on the modal during animation
    const modal = modalRef.current;
    if (modal) {
      modal.style.pointerEvents = 'none';
    }
    
    // Create a new timeline for the close animation
    const closeTl = gsap.timeline({
      onComplete: () => {
        // Only call onClose after the animation completes
        onClose();
        // Re-enable pointer events
        if (modal) {
          modal.style.pointerEvents = 'auto';
        }
        e.currentTarget.removeAttribute('data-animating');
      }
    });
    
    // Animate out in reverse order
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

  // Handle backdrop click
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose()
    }
  }

  if (!service) return null

  // Calculate connection points - from card to screen corners
  const getConnectionPoints = () => {
    if (!cardBounds || !modalBounds) return []

    // Get viewport dimensions
    const viewportWidth = window.innerWidth
    const viewportHeight = window.innerHeight
    
    // Calculate center of the card (where lines will originate from)
    const cardCenterX = cardBounds.left + (cardBounds.width / 2)
    const cardCenterY = cardBounds.top + (cardBounds.height / 2)
    
    // Define the four corners of the screen
    const corners = [
      { x: 0, y: 0 }, // Top-left corner
      { x: viewportWidth, y: 0 }, // Top-right corner
      { x: viewportWidth, y: viewportHeight }, // Bottom-right corner
      { x: 0, y: viewportHeight } // Bottom-left corner
    ]

    // Create connections from card center to each corner
    return corners.map((corner, index) => ({
      from: { x: cardCenterX, y: cardCenterY }, // Start from card center
      to: corner, // End at screen corner
      delay: index * 0.1 // Stagger the animation for each line
    }))
  }

  // Calculate hexagon points
  const getHexagonPoints = (centerX: number, centerY: number, size: number) => {
    const points = [];
    for (let i = 0; i < 6; i++) {
      const angle = (i * 2 * Math.PI / 6) - Math.PI / 6; // Offset by 30 degrees to make flat side on top
      const x = centerX + size * Math.cos(angle);
      const y = centerY + size * Math.sin(angle);
      points.push({ x, y });
    }
    return points;
  };

  // Calculate center points for inside-out animation
  const getCenterPoints = () => {
    if (!cardBounds || !modalBounds) return { hexagonPoints: [], center: { x: 0, y: 0 } }

    const cardCenterX = cardBounds.left + cardBounds.width / 2
    const cardCenterY = cardBounds.top + cardBounds.height / 2
    const panelCenterX = modalBounds.left + modalBounds.width / 2
    const panelCenterY = modalBounds.top + modalBounds.height / 2
    
    const hexagonSize = 125; // 250px width / 2
    const hexagonPoints = getHexagonPoints(panelCenterX, panelCenterY, hexagonSize);

    return {
      cardCenter: { x: cardCenterX, y: cardCenterY },
      panelCenter: { x: panelCenterX, y: panelCenterY },
      hexagonPoints,
      hexagonSize,
      center: { x: panelCenterX, y: panelCenterY }
    }
  }

  // Define proper types for center points
  interface Point {
    x: number;
    y: number;
  }

  interface CenterPoints {
    cardCenter: Point;
    panelCenter: Point;
  }

  // Update CenterPoints interface to include hexagon points
  interface CenterPoints {
    cardCenter: Point;
    panelCenter: Point;
    hexagonPoints: Point[];
    hexagonSize: number;
    center: Point;
  }

  // Get center points for animations with proper type safety
  const defaultCenters: CenterPoints = { 
    cardCenter: { x: 0, y: 0 }, 
    panelCenter: { x: 0, y: 0 },
    hexagonPoints: [],
    hexagonSize: 0,
    center: { x: 0, y: 0 }
  };
  
  const centers: CenterPoints = (() => {
    try {
      const points = getConnectionPoints();
      if (points && points.length > 0) {
        const result = getCenterPoints();
        // Ensure all required properties are present
        return {
          ...defaultCenters,
          ...result
        };
      }
      return defaultCenters;
    } catch (e) {
      return defaultCenters;
    }
  })();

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
          {/* Backdrop with 90% transparency */}
          <div className="absolute inset-0 bg-black/10 backdrop-blur-xs overflow-hidden">
            {/* Hexagon HUD elements */}
            {hudSize.width > 0 && (
              <>
                <HexagonHUD 
                  width={hudSize.width} 
                  height={hudSize.height} 
                  position="left" 
                  isVisible={isOpen}
                />
                <HexagonHUD 
                  width={hudSize.width} 
                  height={hudSize.height} 
                  position="right" 
                  isVisible={isOpen}
                />
              </>
            )}
          </div>

          {/* Connection lines from card corners to panel corners */}
          {cardBounds && modalBounds && connections.length > 0 && (
            <svg className="absolute inset-0 pointer-events-none z-10" width="100%" height="100%">
              <defs>
                <linearGradient id="holographicGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#00f7ff" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#00a2ff" stopOpacity="0.8" />
                </linearGradient>
                
                {/* Main glow effect with increased spread and reduced intensity */}
                <filter id="glow" x="-150%" y="-150%" width="400%" height="400%">
                  {/* Increased blur radius for wider spread */}
                  <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="blur1" />
                  <feGaussianBlur in="SourceGraphic" stdDeviation="16" result="blur2" />
                  <feGaussianBlur in="SourceGraphic" stdDeviation="32" result="blur3" />
                  
                  {/* Reduced opacity for lower intensity */}
                  <feComponentTransfer in="blur1" result="blur1fade">
                    <feFuncA type="linear" slope="0.4" />
                  </feComponentTransfer>
                  <feComponentTransfer in="blur2" result="blur2fade">
                    <feFuncA type="linear" slope="0.3" />
                  </feComponentTransfer>
                  <feComponentTransfer in="blur3" result="blur3fade">
                    <feFuncA type="linear" slope="0.2" />
                  </feComponentTransfer>
                  
                  {/* Combine the blurred layers */}
                  <feMerge>
                    <feMergeNode in="blur3fade" />
                    <feMergeNode in="blur2fade" />
                    <feMergeNode in="blur1fade" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Glowing connection lines from hexagon to screen corners */}
              {connections.map((connection, index) => (
                <motion.g key={index}>
                  {/* Main glowing line - 80% thinner */}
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
                  
                  {/* Glow effect - 80% thinner */}
                  <motion.line
                    x1={connection.from.x}
                    y1={connection.from.y}
                    x2={isOpen ? connection.to.x : connection.from.x}
                    y2={isOpen ? connection.to.y : connection.from.y}
                    stroke="url(#holographicGradient)"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeOpacity="0.3"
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

              {/* Holographic frame around panel - continuously animating */}
              {connections.length > 0 && (
                <motion.polygon
                  points={connections.map((c) => `${c.to.x},${c.to.y}`).join(" ")}
                  fill="none"
                  stroke="rgba(0, 200, 255, 0.5)"
                  strokeWidth="1.5"
                  filter="url(#glow)"
                  initial={{ opacity: 0, strokeDashoffset: 100 }}
                  animate={{
                    opacity: 1,
                    strokeDashoffset: [100, 0, -100, -200],
                    transition: {
                      opacity: { duration: 0.8, delay: 0.9 },
                      strokeDashoffset: {
                        duration: 8,
                        repeat: Number.POSITIVE_INFINITY,
                        ease: "linear",
                        delay: 0.9
                      },
                    },
                  }}
                  exit={{
                    opacity: 0,
                    strokeDashoffset: 100,
                    transition: { duration: 0.8 },
                  }}
                />
              )}

              {/* Central Hexagon with connection lines */}
              {centers.hexagonPoints && centers.hexagonPoints.length > 0 && (
                <>
                  {/* Draw the hexagon with animated dotted outline */}
                  <motion.polygon
                    points={centers.hexagonPoints.map(p => `${p.x},${p.y}`).join(' ')}
                    fill="none"
                    stroke="rgba(0, 200, 255, 0.6)"
                    strokeWidth="1.5"
                    strokeDasharray="8,4"
                    initial={{ opacity: 0, scale: 0.8, strokeDashoffset: 100 }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                      strokeDashoffset: [100, 0, -100, -200],
                      transition: {
                        opacity: { duration: 0.5, delay: 0.4 },
                        scale: { duration: 0.5, delay: 0.4 },
                        strokeDashoffset: {
                          duration: 8,
                          repeat: Number.POSITIVE_INFINITY,
                          ease: "linear",
                          delay: 0.4
                        }
                      }
                    }}
                    filter="url(#distanceGlow)"
                  />
                  
                  {/* Draw connection lines to hexagon corners */}
                  {centers.hexagonPoints.map((point, index) => {
                    // Connect card center to hexagon point
                    return (
                      <motion.line
                        key={`hex-line-${index}`}
                        x1={centers.cardCenter.x}
                        y1={centers.cardCenter.y}
                        x2={point.x}
                        y2={point.y}
                        stroke="rgba(0, 200, 255, 0.6)"
                        strokeWidth="1"
                        filter="url(#distanceGlow)"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{
                          pathLength: 1,
                          opacity: [0.3, 0.6, 0.3],
                          transition: {
                            pathLength: { 
                              duration: 0.8, 
                              delay: 0.2 + (index * 0.1),
                              ease: "easeOut"
                            },
                            opacity: { 
                              duration: 2, 
                              repeat: Number.POSITIVE_INFINITY, 
                              ease: "easeInOut" 
                            },
                          },
                        }}
                      />
                    );
                  })}
                </>
              )}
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
            ref={modalRef}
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
            {/* Video background overlay from card - scales with panel */}
            <motion.div
              className="absolute inset-0 rounded-3xl overflow-hidden"
              variants={{
                hidden: { scale: 0.9, opacity: 0 },
                visible: { 
                  scale: 1, 
                  opacity: 1,
                  transition: {
                    scale: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
                    opacity: { duration: 0.4, ease: "easeOut" }
                  }
                },
                exit: { 
                  scale: 0.9, 
                  opacity: 0,
                  transition: { 
                    duration: 0.4, 
                    ease: [0.6, 0.04, 0.98, 0.34] 
                  } 
                }
              }}
              animate={{
                scale: isCardHovered ? 1.05 : 1,
                transition: { duration: 0.3, ease: "easeOut" }
              }}
              style={{
                transformOrigin: "center center",
              }}
            >
              <div
                className="w-full h-full"
                style={{
                  background: `
                    linear-gradient(45deg, 
                      rgba(30, 30, 30, 0.3) 0%, 
                      rgba(60, 60, 60, 0.2) 50%, 
                      rgba(30, 30, 30, 0.3) 100%
                    )
                  `,
                  backgroundSize: "200% 200%",
                  animation: "videoShimmer 3s ease-in-out infinite",
                }}
              />
            </motion.div>

            {/* Main panel background */}
            <div
              className="absolute inset-0 rounded-3xl"
              style={{
                background: `
                  linear-gradient(135deg, 
                    rgba(0, 255, 255, 0.2) 0%, 
                    rgba(0, 150, 255, 0.15) 50%, 
                    rgba(0, 255, 255, 0.2) 100%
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

const HolographicCheckpoint = () => {
  return (
    <div className="fixed left-0 right-0 h-[200px] top-1/2 -translate-y-1/2 pointer-events-none z-0 overflow-hidden">
      <div className="relative w-full max-w-4xl mx-auto h-full">
        {/* Left holographic pillar */}
        <div className="absolute left-0 w-[100px] h-[150px] top-1/2 -translate-y-1/2 bg-gradient-to-b from-cyan-500/30 to-transparent rounded-full filter blur-[20px] transform -rotate-12" 
          style={{
            boxShadow: '0 0 50px 10px rgba(0,252,252,0.6)',
            animation: 'pulse 2s infinite alternate'
          }} 
        />
        
        {/* Right holographic pillar */}
        <div className="absolute right-0 w-[100px] h-[150px] top-1/2 -translate-y-1/2 bg-gradient-to-b from-cyan-500/30 to-transparent rounded-full filter blur-[20px] transform rotate-12"
          style={{
            boxShadow: '0 0 50px 10px rgba(0,252,252,0.6)',
            animation: 'pulse 2s infinite alternate 0.5s'
          }}
        />
        
        {/* Connecting beam */}
        <div className="absolute left-1/2 -translate-x-1/2 w-[calc(100%-300px)] h-[2px] top-1/2 -translate-y-1/2 bg-gradient-to-r from-cyan-500/30 via-cyan-500/50 to-cyan-500/30" />
      </div>
      
      <style jsx>{`
        @keyframes pulse {
          0% { opacity: 0.7; }
          100% { opacity: 1; }
        }
      `}</style>
    </div>
  );
};

// Legacy ServiceCard component (unused in carousel, keeping for reference)
const LegacyServiceCard = React.memo(({ service, index }: { service: ServiceCard; index: number }) => {
  return (
    <div className="relative w-[500px] h-[350px] rounded-3xl overflow-hidden bg-black/30 border border-white/10 backdrop-blur-lg">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        
      />
      
      <div className="relative z-10 h-full flex flex-col justify-center items-center text-center p-8">
        <p className="text-sm text-white/80 mb-3 tracking-[0.3em] font-light uppercase">
          {service.subtitle}
        </p>
        <h2 className="text-4xl font-bold text-white mb-6 tracking-tight">
          {service.title}
        </h2>
        <div className="px-5 py-2 rounded-full bg-black/30 border border-white/20">
          <span className="text-xs text-white/90 tracking-wider font-medium uppercase">
            {service.category}
          </span>
        </div>
      </div>
    </div>
  )
})

function NavigationSidebar({ onCardClick }: { onCardClick: (index: number) => void }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  
  // Create a ref callback that properly handles the ref assignment
  const setCardRef = useCallback((index: number) => (el: HTMLElement | null) => {
    cardRefs.current[index] = el;
  }, []);

  useEffect(() => {
    // Set up intersection observer to track which card is in view
    const options = {
      root: null,
      rootMargin: '0px',
      threshold: 0.6, // Trigger when 60% of the card is visible
    };

    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const index = cardRefs.current.findIndex(ref => ref === entry.target);
          if (index !== -1) {
            setActiveIndex(index);
          }
        }
      });
    };

    observerRef.current = new IntersectionObserver(handleIntersect, options);
    
    // Observe all card elements
    cardRefs.current.forEach(card => {
      if (card) observerRef.current?.observe(card);
    });

    // Cleanup
    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);
  // Update card refs when services change
  useEffect(() => {
    // Initialize refs array
    cardRefs.current = cardRefs.current.slice(0, services.length);
  }, [services]);

  return (
    <div className="fixed left-4 top-1/2 -translate-y-1/2 z-30 space-y-3 bg-black/20 backdrop-blur-sm rounded-2xl p-4 border border-white/10">
      {services.map((service, index) => (
        <motion.button
          key={service.id}
          ref={setCardRef(index)}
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

// Optimized ParticleField with reduced particle count and improved performance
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

    // Reduced particle count for better performance
    for (let i = 0; i < 75; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        size: (Math.random() * 2 + 1) * 0.5,
        opacity: Math.random() * 0.4 + 0.2,
        baseOpacity: Math.random() * 0.4 + 0.2,
        glowIntensity: 0,
        hue: Math.random() * 60 + 180,
      })
    }

    // Mouse tracking
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY }
    }

    // Draw diamond shape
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

      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particles.forEach((particle, i) => {
        // Normal movement
        particle.x += particle.vx
        particle.y += particle.vy

        // Wrap around screen
        if (particle.x < 0) particle.x = canvas.width
        if (particle.x > canvas.width) particle.x = 0
        if (particle.y < 0) particle.y = canvas.height
        if (particle.y > canvas.height) particle.y = 0

        // Reset glow
        particle.glowIntensity = 0
        particle.opacity = particle.baseOpacity

        // Check distance to mouse for hover reaction
        const mouseDistance = Math.sqrt(
          Math.pow(particle.x - mouseRef.current.x, 2) + Math.pow(particle.y - mouseRef.current.y, 2),
        )

        if (mouseDistance < 100) {
          particle.glowIntensity = Math.max(particle.glowIntensity, (100 - mouseDistance) / 100) * 0.65
          particle.opacity = Math.min(1, particle.baseOpacity + particle.glowIntensity * 0.65)
        }

        // Check distance to other particles for electrifying effect
        particles.forEach((otherParticle, j) => {
          if (i !== j) {
            const distance = Math.sqrt(
              Math.pow(particle.x - otherParticle.x, 2) + Math.pow(particle.y - otherParticle.y, 2),
            )

            if (distance < 80) {
              const intensity = (80 - distance) / 80
              particle.glowIntensity = Math.max(particle.glowIntensity, intensity * 0.52)
              particle.opacity = Math.min(1, particle.baseOpacity + intensity * 0.39)

              // Draw connection line
              if (distance < 80) {  // Increased connection distance
                ctx.beginPath()
                ctx.moveTo(particle.x, particle.y)
                ctx.lineTo(otherParticle.x, otherParticle.y)
                // Enhanced line visibility with higher opacity and more vibrant color
                ctx.strokeStyle = `hsla(${particle.hue}, 85%, 70%, ${Math.min(1, intensity * 0.4)})`
                // Adjusted thickness - halfway between original and increased size
                ctx.lineWidth = intensity * 2.5  // Original was 2.0, increased to 3.0, now set to 2.5
                // Add a subtle glow effect to the lines
                ctx.shadowColor = `hsla(${particle.hue}, 85%, 70%, ${intensity * 0.5})`
                ctx.shadowBlur = 3
                ctx.stroke()
                // Reset shadow after drawing the line
                ctx.shadowBlur = 0
              }
            }
          }
        })

        // Draw particle with glow
        const baseGlow = particle.glowIntensity * (1 + (intensity - 1) * 0.5) * intensityMultiplier // Scale glow with intensity and multiplier
        const glowSize = particle.size + baseGlow * 12.0 // Increased maximum glow size with multiplier

        // Outer glow
        if (baseGlow > 0) {
          const glowHue = (particle.hue + (intensity - 1) * 10) % 360 // Slight hue shift for more dynamic look
          ctx.shadowColor = `hsl(${glowHue}, 85%, 70%)`
          ctx.shadowBlur = glowSize * (1 + (intensity - 1) * 0.5) * intensityMultiplier // Scale blur with intensity and multiplier
          ctx.fillStyle = `hsla(${glowHue}, 85%, 70%, ${baseGlow * 0.3 * intensity})` // More intense glow
          drawDiamond(ctx, particle.x, particle.y, glowSize)
          ctx.fill()
        }

        // Main particle with enhanced glow when panel is open
        const particleHue = (particle.hue + (intensity - 1) * 5) % 360
        ctx.shadowColor = `hsl(${particleHue}, 85%, 75%)`
        ctx.shadowBlur = particle.size * (1.3 + (intensity - 1) * 0.7)
        ctx.fillStyle = `hsla(${particleHue}, 85%, 75%, ${Math.min(1, particle.opacity * intensity * 1.2)})`
        drawDiamond(ctx, particle.x, particle.y, particle.size)
        ctx.fill()

        // Reset shadow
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

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0" style={{ background: "#000000" }} />
})

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      when: "beforeChildren"
    }
  }
};

export default function VerticalCards() {
  // Modal and interaction states
  const [selectedService, setSelectedService] = useState<ServiceCard | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [cardBounds, setCardBounds] = useState<DOMRect | null>(null)
  const [isCardHovered, setIsCardHovered] = useState(false)
  const [particleIntensity, setParticleIntensity] = useState(1)
  const [isLoading, setIsLoading] = useState(true)
  
  // Carousel states
  const [progress, setProgress] = useState(50)
  const [active, setActive] = useState(0)
  const [isDown, setIsDown] = useState(false)
  const [startX, setStartX] = useState(0)
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 })
  
  // Refs
  const cardRefs = useRef<Array<HTMLDivElement | null>>([])
  const carouselItemsRef = useRef<HTMLDivElement[]>([])
  
  // Carousel constants
  const speedWheel = 0.02
  const speedDrag = -0.15

  // Calculate z-index for carousel items
  const getZindex = useCallback((array: any[], index: number) => 
    array.map((_, i) => (index === i) ? array.length : array.length - Math.abs(index - i))
  , [])

  const zIndexMap = useMemo(() => 
    getZindex(services, active), [active, getZindex]
  )

  // Display carousel items with proper positioning
  const displayItems = useCallback((item: HTMLDivElement, index: number, active: number) => {
    const zIndex = zIndexMap[index]
    item.style.setProperty('--zIndex', zIndex.toString())
    item.style.setProperty('--active', ((index - active) / services.length).toString())
  }, [zIndexMap])

  // Animate carousel based on progress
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
  
  // Simulate loading state
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 500)
    
    return () => clearTimeout(timer)
  }, [])

  // Carousel wheel handling
  const handleWheel = useCallback((e: WheelEvent) => {
    e.preventDefault()
    
    // More responsive wheel handling
    const normalizedDelta = Math.sign(e.deltaY) * Math.min(Math.abs(e.deltaY), 100)
    const wheelProgress = normalizedDelta * speedWheel
    
    setProgress(prev => {
      const newProgress = prev + wheelProgress
      return Math.max(0, Math.min(newProgress, 100))
    })
  }, [speedWheel])

  // Mouse and touch handling for carousel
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

  // Add carousel event listeners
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
    const audio = new Audio('/scifi_1.mp3')
    audio.volume = 0.5
    
    if (reverse) {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
      const source = audioContext.createMediaElementSource(audio)
      const reverseGain = audioContext.createGain()
      
      audio.addEventListener('canplaythrough', () => {
        audio.pause()
        audio.currentTime = audio.duration || 1
        audio.playbackRate = -1
        audio.play().catch(error => console.log('Reverse audio play failed:', error))
      }, { once: true })
      
      source.connect(reverseGain)
      reverseGain.connect(audioContext.destination)
    } else {
      audio.play().catch(error => console.log('Audio play failed:', error))
    }
    
    return audio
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
      <div className="flex items-center justify-center min-h-screen bg-black">
        <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    )
  }

  return (
    <div className="carousel-container relative min-h-screen overflow-hidden">
      <HolographicCheckpoint />
      // <ParticleField intensity={1.5} intensityMultiplier={particleIntensity} />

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
          >
            <div className="carousel-box relative">
              {/* Gradient background */}
              <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-2xl" style={{
                borderRadius: '16px'
              }} />
              
              {/* Holographic overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-blue-500/10 pointer-events-none rounded-2xl" style={{
                borderRadius: '16px'
              }} />
              
              {/* Globe with Vignette and Glow Effect - Only for active/hovered card */}
              <div className={`absolute inset-0 flex items-center justify-center pointer-events-none transition-opacity duration-500 ${
                active === index ? 'opacity-100' : 'opacity-0'
              }`}>
                {/* Foggy Glow Reflection */}
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 rounded-full blur-xl" 
                  style={{
                    width: '140%',
                    height: '140%',
                    maskImage: 'radial-gradient(circle, black 30%, transparent 70%)',
                    WebkitMaskImage: 'radial-gradient(circle, black 30%, transparent 70%)',
                  }}
                ></div>
                
                {/* Globe with Vignette */}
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
                  
                  {/* Enhanced foggy rim effect */}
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
                  ></div>
                  
                  {/* Secondary glow layer */}
                  <div className="absolute inset-0" 
                    style={{
                      background: 'radial-gradient(ellipse at center, transparent 50%, rgba(0, 200, 255, 0.15) 70%, transparent 90%)',
                      filter: 'blur(20px)',
                      opacity: 0.6,
                      zIndex: -2,
                      width: '160%',
                      height: '160%',
                      margin: '-30%',
                      borderRadius: '50%'
                    }}
                  ></div>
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
        .animate-spin-slow {
          animation: spin-slow 15s linear infinite;
        }

        /* Globe container for 3D effect */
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
        
        .carousel-item:hover .globe-container::after {
          opacity: 0.5;
          transform: scale(1.2);
        }

        .carousel-container {
          background: #000000;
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
          background: rgba(0, 0, 0, 0.2);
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
        
        @keyframes crystalline {
          0% { background-position: 0% 0%; }
          100% { background-position: 200% 200%; }
        }
        
        .animate-crystalline {
          animation: crystalline 8s linear infinite;
        }
        
        .perspective-1000 {
          perspective: 1000px;
        }
        
        @keyframes videoShimmer {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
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
