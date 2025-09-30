"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight, X } from "lucide-react"
import { servicesData, type Service } from "@/lib/services-data"

export default function ServicesCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedCard, setSelectedCard] = useState<Service | null>(null)
  const [clickedCardId, setClickedCardId] = useState<number | null>(null)
  const [isMounted, setIsMounted] = useState(false)

  // Audio refs with proper null checking
  const switchSoundRef = useRef<HTMLAudioElement | null>(null)
  const closeSoundRef = useRef<HTMLAudioElement | null>(null)
  const openSoundRef = useRef<HTMLAudioElement | null>(null)

  // Track mount state
  useEffect(() => {
    setIsMounted(true)
  }, [])

  // Play sound function with proper type checking
  const playSound = (audioRef: React.RefObject<HTMLAudioElement | null>) => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0
      audioRef.current.play().catch((error) => {
        console.warn('Audio playback failed:', error)
      })
    }
  }

  // Setup audio
  useEffect(() => {
    const setupAudio = (audioRef: React.RefObject<HTMLAudioElement | null>) => {
      if (audioRef.current) {
        audioRef.current.volume = 0.4
        audioRef.current.preload = 'auto'
        audioRef.current.load()
      }
    }

    // Only setup audio if we're in a browser environment
    if (typeof window !== 'undefined') {
      setupAudio(switchSoundRef)
      setupAudio(closeSoundRef)
      setupAudio(openSoundRef)
    }
  }, [])


  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + servicesData.length) % servicesData.length)
    playSound(switchSoundRef)
  }

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % servicesData.length)
    playSound(switchSoundRef)
  }

  const handleCardClick = (service: Service, index: number) => {
    const position = getCardPosition(index)

    if (position === 0) {
      setSelectedCard(service)
      setClickedCardId(service.id)
      playSound(openSoundRef)

      // Remove clicked state after animation
      setTimeout(() => setClickedCardId(null), 2000)
    } else {
      setCurrentIndex(index)
      playSound(switchSoundRef)
    }
  }

  const handleCloseModal = () => {
    setSelectedCard(null)
    playSound(closeSoundRef)
  }

  const getCardPosition = (index: number): number => {
    let pos = index - currentIndex
    // Adjust position for infinite loop
    if (pos > Math.floor(servicesData.length / 2)) {
      pos -= servicesData.length
    } else if (pos < -Math.floor(servicesData.length / 2)) {
      pos += servicesData.length
    }
    return pos
  }

  return (
    <div className="relative min-h-screen bg-transparent overflow-hidden">
      {/* Audio Elements - All using the same click sound for consistency */}
      <audio ref={switchSoundRef} preload="auto">
        <source src="/click.mp3" type="audio/mpeg" />
      </audio>
      <audio ref={closeSoundRef} preload="auto">
        <source src="/click.mp3" type="audio/mpeg" />
      </audio>
      <audio ref={openSoundRef} preload="auto">
        <source src="/click.mp3" type="audio/mpeg" />
      </audio>

      {/* Main Carousel Container */}
      <div className="relative h-screen flex items-center justify-center z-10">
        <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-[150px]">
          {/* Progress Indicators */}
          <div className="absolute top-[70px] left-1/2 -translate-x-1/2 z-30 flex items-center space-x-2 sm:space-x-3">
            {servicesData.map((_, index) => (
              <button
                key={index}
                className={`w-2 h-2 rotate-45 transition-all duration-300 ${
                  index === currentIndex
                    ? "bg-white shadow-[0_0_5.6px_rgba(255,255,255,0.42)] scale-125"
                    : "bg-white/30 hover:bg-white/50"
                }`}
                onClick={() => {
                  setCurrentIndex(index)
                  playSound(switchSoundRef)
                }}
              />
            ))}
          </div>

          {/* Cards Container */}
          <div className="relative h-[400px] sm:h-[500px] lg:h-[600px] flex items-center justify-center perspective-1000">
            {servicesData.map((service, index) => {
              const position = getCardPosition(index)
              const isCenter = position === 0
              const isVisible = true // Always show all cards for continuous effect
              const isClicked = clickedCardId === service.id
              const cardSpacing = isMounted && window.innerWidth < 768 ? 220 : 340
              const xPosition = position * cardSpacing

              // Calculate scale and z-index based on position
              const baseScale = 1 - Math.min(Math.abs(position) * 0.08, 0.3)
              const scale = isCenter ? baseScale * 1.2 : baseScale // 20% larger center card
              const zIndex = isCenter ? 50 : 20 - Math.abs(position) * 2
              const opacity = 1 - Math.min(Math.abs(position) * 0.15, 0.5) // More subtle opacity change
              const rotation = position * -10 // Slightly less rotation for side cards

              return (
                <motion.div
                  key={`${service.id}-${index}`}
                  className={`absolute cursor-pointer 
                    before:absolute before:inset-0 before:bg-gradient-to-r before:from-blue-500/20 before:to-purple-500/20
                    before:opacity-0 before:transition-opacity before:duration-300
                    hover:before:opacity-100
                    overflow-hidden ${isCenter 
                      ? 'brightness-125 contrast-125 drop-shadow-lg' 
                      : 'brightness-90 contrast-110 drop-shadow-sm'
                    }`}
                  style={{
                    zIndex: Math.floor(zIndex),
                    transformStyle: 'preserve-3d',
                    transformOrigin: 'center center',
                    willChange: 'transform, opacity, filter',
                  }}
                  animate={{
                    x: xPosition,
                    scale: scale,
                    opacity: opacity,
                    rotateY: rotation,
                  }}
                  transition={{
                    duration: 0.8,
                    ease: [0.22, 1, 0.36, 1],
                    x: { 
                      type: 'spring', 
                      stiffness: 280, 
                      damping: 28,
                      mass: 0.7,
                      restDelta: 0.01
                    },
                    scale: { 
                      type: 'spring',
                      stiffness: 180,
                      damping: 15,
                      mass: 0.6,
                      restDelta: 0.005
                    },
                    rotateY: { 
                      type: 'spring',
                      stiffness: 70,
                      damping: 12,
                      mass: 0.5,
                      restDelta: 0.01
                    },
                    opacity: { 
                      duration: 0.6, 
                      ease: [0.4, 0, 0.2, 1],
                    }
                  }}
                  whileHover={{
                    scale: isCenter ? 1.25 : scale * 1.1, // More pronounced scale on center card
                    rotateY: isCenter ? 0 : rotation * 0.8, // Reduced rotation on hover for side cards
                    x: isCenter ? 0 : xPosition * 1.1, // Slight outward movement on hover
                    transition: { 
                      duration: 0.3,
                      ease: 'easeOut',
                      x: { type: 'spring', stiffness: 300, damping: 15 }
                    }
                  }}
                  whileTap={{
                    scale: isCenter ? 0.96 : scale * 0.95,
                    transition: { 
                      duration: 0.15,
                      ease: 'easeInOut'
                    }
                  }}
                  onClick={() => handleCardClick(service, index)}
                >
                  <ServiceCard service={service} isCenter={isCenter} isClicked={isClicked} />
                </motion.div>
              )
            })}
          </div>

          {/* Ground Plane for Reflections */}
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

          {/* Navigation Arrows - Aligned with progress indicators */}
          <button
            className="absolute left-[calc(50%-185px)] top-[40px] z-30 p-2 sm:p-2 border border-white/30 bg-black/60 backdrop-blur-sm hover:bg-white/20 transition-all duration-200 rounded-lg hover:scale-110 flex items-center justify-center"
            onClick={handlePrevious}
            aria-label="Previous service"
            style={{ transform: 'translateY(50%)' }}
          >
            <ChevronLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
          </button>
          <button
            className="absolute right-[calc(50%-185px)] top-[40px] z-30 p-2 sm:p-2 border border-white/30 bg-black/60 backdrop-blur-sm hover:bg-white/20 transition-all duration-200 rounded-lg hover:scale-110 flex items-center justify-center"
            onClick={handleNext}
            aria-label="Next service"
            style={{ transform: 'translateY(50%)' }}
          >
            <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
          </button>

          {/* Progress indicators moved to top */}
        </div>
      </div>

      {/* Futuristic Modal with Grid Background */}
      <AnimatePresence>
        {selectedCard && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{
              backgroundColor: "rgba(0, 0, 0, 0.85)",
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              className="relative w-full max-w-4xl border border-white/20 rounded-2xl p-4 sm:p-6 lg:p-8 max-h-[90vh] overflow-y-auto scrollbar-hide bg-gradient-to-br from-gray-900 to-black"
              style={{
                backdropFilter: "blur(8px)",
              }}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              {/* Animated Blue Glow - Top Edge */}
              <motion.div
                className="absolute top-0 left-0 w-full h-[3px] pointer-events-none rounded-t-2xl"
                style={{
                  background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2) 40%, rgba(255,255,255,0.5) 50%, rgba(255,255,255,0.2) 60%, transparent)',
                }}
                animate={{ backgroundPosition: ["0% 0%", "100% 0%"] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
              />
              {/* Animated Red Glow - Bottom Edge */}
              <motion.div
                className="absolute bottom-0 left-0 w-full h-[3px] pointer-events-none rounded-b-2xl"
                style={{
                  background: 'linear-gradient(270deg, transparent, rgba(255,255,255,0.2) 40%, rgba(255,255,255,0.5) 50%, rgba(255,255,255,0.2) 60%, transparent)',
                }}
                animate={{ backgroundPosition: ["100% 0%", "0% 0%"] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
              />
              {/* Animated Blue Glow - Left Edge */}
              <motion.div
                className="absolute left-0 top-0 h-full w-[3px] pointer-events-none rounded-l-2xl"
                style={{
                  background: 'linear-gradient(180deg, transparent, rgba(255,255,255,0.2) 40%, rgba(255,255,255,0.5) 50%, rgba(255,255,255,0.2) 60%, transparent)',
                }}
                animate={{ backgroundPosition: ["0% 0%", "0% 100%"] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
              />
              {/* Animated Red Glow - Right Edge */}
              <motion.div
                className="absolute right-0 top-0 h-full w-[3px] pointer-events-none rounded-r-2xl"
                style={{
                  background: 'linear-gradient(0deg, transparent, rgba(255,255,255,0.2) 40%, rgba(255,255,255,0.5) 50%, rgba(255,255,255,0.2) 60%, transparent)',
                }}
                animate={{ backgroundPosition: ["0% 100%", "0% 0%"] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
              />
              <button
                className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2 rounded-full hover:bg-white/10 transition-colors z-10"
                onClick={handleCloseModal}
              >
                <X className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </button>

              <div className="pr-8 sm:pr-12">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2 text-white">{selectedCard.title}</h2>
                <p className="text-lg sm:text-xl text-gray-300 mb-4 sm:mb-6 font-inter">{selectedCard.subtitle}</p>

                <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4 text-white">Overview</h3>
                    <p className="text-gray-300 leading-relaxed mb-4 sm:mb-6 font-inter text-sm sm:text-base">
                      {selectedCard.details}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4 text-white">Key Features</h3>
                    <ul className="space-y-2 sm:space-y-3">
                      {selectedCard.features.map((feature, index) => (
                        <motion.li
                          key={index}
                          className="flex items-center text-gray-300 font-inter text-sm sm:text-base"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                        >
                          <div className="w-2 h-2 bg-white rounded-full mr-3 flex-shrink-0" />
                          {feature}
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

// Service Card Component with Rectangular Shape and Edge Glows
function ServiceCard({ service, isCenter, isClicked }: { service: Service; isCenter: boolean; isClicked: boolean }) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return

    const rect = cardRef.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2

    const mouseX = e.clientX - centerX
    const mouseY = e.clientY - centerY

    const normalizedX = (mouseX / (rect.width / 2)) * 0.8
    const normalizedY = (mouseY / (rect.height / 2)) * 0.8

    const clampedX = Math.max(-1, Math.min(1, normalizedX))
    const clampedY = Math.max(-1, Math.min(1, normalizedY))

    setMousePosition({
      x: clampedX,
      y: clampedY,
    })
  }

  const handleMouseEnter = () => {
    setIsHovered(true)
  }

  const handleMouseLeave = () => {
    setIsHovered(false)
    setMousePosition({ x: 0, y: 0 })
  }

  return (
    <motion.div
      ref={cardRef}
      className={`relative w-48 h-64 sm:w-56 sm:h-72 lg:w-64 lg:h-80 ${isCenter ? "shadow-2xl shadow-white/10" : ""}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      animate={{
        scale: isHovered ? 1.05 : 1,
        rotateX: isHovered ? mousePosition.y * -12 : 0,
        rotateY: isHovered ? mousePosition.x * 15 : 0,
        z: isHovered ? 40 : 0,
      }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 30,
        mass: 0.8,
      }}
      style={{
        transformStyle: "preserve-3d",
        transformOrigin: "center center",
      }}
    >
      {/* Card Background - Completely Opaque When Not Hovered */}
      <motion.div
        className="absolute inset-0 border border-white/20 rounded-xl overflow-hidden bg-gradient-to-br from-gray-900 to-black"
        animate={{
          opacity: 1, // Always keep fully opaque
          borderColor: isHovered ? 'rgba(255, 255, 255, 0.3)' : 'rgba(255, 255, 255, 0.2)',
        }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 30,
          mass: 0.8,
        }}
      >
        {/* Center card highlight */}
        {isCenter && <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-xl" />}
      </motion.div>

      {/* Edge Glow Animation - Click Effect */}
      <motion.div
        className="absolute inset-0 rounded-xl"
        animate={
          isClicked
            ? {
                boxShadow: [
                  "0 0 0 rgba(255,255,255,0)",
                  "0 0 14px rgba(255,255,255,0.3)",
                  "0 0 0 rgba(255,255,255,0)",
                ],
              }
            : {}
        }
        transition={{
          duration: 2,
          ease: "easeInOut",
        }}
      />

      {/* Border Effects with Rectangular Shape */}
      <div className="absolute inset-0 rounded-xl overflow-hidden">
        <div className="absolute inset-[1px] bg-gradient-to-br from-gray-900/50 to-black/50 rounded-xl" />
        {isCenter && (
          <>
            {/* Animated White Glow - Top Edge */}
            <motion.div
              className="absolute top-0 left-0 w-full h-[3px] pointer-events-none"
              style={{
                background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3) 40%, rgba(255,255,255,0.7) 50%, rgba(255,255,255,0.3) 60%, transparent)',
                borderRadius: '8px',
                opacity: isHovered ? 1 : 0.8,
              }}
              animate={{ backgroundPosition: ["0% 0%", "100% 0%"] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
            />
            {/* Animated White Glow - Bottom Edge */}
            <motion.div
              className="absolute bottom-0 left-0 w-full h-[3px] pointer-events-none"
              style={{
                background: 'linear-gradient(270deg, transparent, rgba(255,255,255,0.3) 40%, rgba(255,255,255,0.7) 50%, rgba(255,255,255,0.3) 60%, transparent)',
                borderRadius: '8px',
                opacity: isHovered ? 1 : 0.8,
              }}
              animate={{ backgroundPosition: ["100% 0%", "0% 0%"] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
            />
            {/* Animated White Glow - Left Edge */}
            <motion.div
              className="absolute left-0 top-0 h-full w-[3px] pointer-events-none"
              style={{
                background: 'linear-gradient(180deg, transparent, rgba(255,255,255,0.3) 40%, rgba(255,255,255,0.7) 50%, rgba(255,255,255,0.3) 60%, transparent)',
                borderRadius: '8px',
                opacity: isHovered ? 1 : 0.8,
              }}
              animate={{ backgroundPosition: ["0% 0%", "0% 100%"] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
            />
            {/* Animated White Glow - Right Edge */}
            <motion.div
              className="absolute right-0 top-0 h-full w-[3px] pointer-events-none"
              style={{
                background: 'linear-gradient(0deg, transparent, rgba(255,255,255,0.3) 40%, rgba(255,255,255,0.7) 50%, rgba(255,255,255,0.3) 60%, transparent)',
                borderRadius: '8px',
                opacity: isHovered ? 1 : 0.8,
              }}
              animate={{ backgroundPosition: ["0% 100%", "0% 0%"] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
            />
          </>
        )}
      </div>

      {/* Card Content - Always Opaque and Visible */}
      <div className="relative z-10 p-4 sm:p-5 lg:p-6 h-full flex flex-col justify-between">
        <div>
          <h3 className="text-lg sm:text-xl font-semibold mb-2 text-white opacity-100">{service.title}</h3>
          <p className="text-xs sm:text-sm mb-3 sm:mb-4 font-inter text-gray-400 opacity-100">{service.subtitle}</p>
          <p className="text-xs sm:text-sm leading-relaxed font-inter line-clamp-4 text-gray-300 opacity-100">
            {service.description}
          </p>
        </div>

        <div className="mt-3 sm:mt-4">
          <div className="flex flex-wrap gap-1">
            {service.features.slice(0, 2).map((feature, index) => (
              <span
                key={index}
                className="text-xs px-2 py-1 rounded-full font-inter whitespace-nowrap border bg-white/10 border-white/10 text-gray-300 opacity-100"
              >
                {feature}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Corner Decorations - Rectangular Shape */}
      <div className="absolute top-2 left-2 w-3 h-3 border-l border-t border-white/30 rounded-tl" />
      <div className="absolute top-2 right-2 w-3 h-3 border-r border-t border-white/30 rounded-tr" />
      <div className="absolute bottom-2 left-2 w-3 h-3 border-l border-b border-white/30 rounded-bl" />
      <div className="absolute bottom-2 right-2 w-3 h-3 border-r border-b border-white/30 rounded-br" />

      {/* Enhanced 3D Depth Shadow with Rectangular Shape */}
      <motion.div
        className="absolute inset-0 rounded-xl bg-black/50 -z-10"
        animate={{
          x: isHovered ? mousePosition.x * 12 : 0,
          y: isHovered ? mousePosition.y * 12 : 0,
          scale: isHovered ? 1.03 : 1,
          opacity: isHovered ? 0.8 : 0.4,
        }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 30,
          mass: 0.8,
        }}
        style={{ transform: "translateZ(-30px)" }}
      />
    </motion.div>
  )
}