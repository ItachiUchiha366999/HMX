"use client"

import { useState, useEffect, useRef } from "react"
import { motion } from "framer-motion"

export default function LightReactiveBackground() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [mousePosition, setMousePosition] = useState({ x: 0.5, y: 0.5 })
  const [fromCenter, setFromCenter] = useState(0)
  const [isLoaded, setIsLoaded] = useState(false)
  const [interacted, setInteracted] = useState(false)
  const [showLogo, setShowLogo] = useState(false)
  const [isInFooter, setIsInFooter] = useState(false)

  // Calculate distance from center (exact conversion from FooterSection)
  const calculateFromCenter = ({ x, y }: { x: number; y: number }) => {
    return Math.min(Math.max(0, Math.sqrt((y - 0.5) * (y - 0.5) + (x - 0.5) * (x - 0.5)) / 0.5), 1)
  }

  // Handle mouse movement globally
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setInteracted(true)
      const x = e.clientX / window.innerWidth
      const y = e.clientY / window.innerHeight

      const newPosition = { x, y }
      const newFromCenter = calculateFromCenter(newPosition)

      setMousePosition(newPosition)
      setFromCenter(newFromCenter)
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  // Loading effect (exact conversion from FooterSection)
  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 500)
    return () => clearTimeout(timer)
  }, [])

  // Dynamic CSS variables (exact conversion from FooterSection)
  const dynamicStyles = {
    '--bgoffsetx': `${2.9 * mousePosition.x}px`,
    '--bgoffsety': `${4.3 * mousePosition.y}px`,
    '--pointerx': `${100 * mousePosition.x}%`,
    '--pointery': `${100 * mousePosition.y}%`,
    '--from-center': fromCenter,
    '--ratio-x': mousePosition.x,
    '--ratio-y': mousePosition.y,
  } as React.CSSProperties

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 w-full h-full overflow-hidden"
      style={{
        zIndex: 5,
        ...dynamicStyles,
        background: `
          linear-gradient(135deg,
            hsl(28deg calc(90% * var(--from-center)) 15%),
            hsl(198deg calc(90% * var(--from-center)) 15%)
          ),
          url('https://assets.codepen.io/13471/silver-glitter-background.png'),
          url('https://assets.codepen.io/13471/silver-glitter-background.png'),
          radial-gradient(
            farthest-corner circle at var(--pointerx) var(--pointery),
            hsla(0, 30%, 100%, 1) 20px,
            hsla(0, 30%, 90%, 0.38) 150px,
            hsla(0, 30%, 0%, 1) 65%
          )
        `,
        backgroundPosition: `
          calc(70% + var(--bgoffsetx)) calc(70% + var(--bgoffsety)),
          calc(30% - var(--bgoffsetx)) calc(30% - var(--bgoffsety))
        `,
        backgroundSize: 'cover, 560px auto, 400px auto, cover',
        backgroundBlendMode: 'overlay, multiply, color, overlay',
        opacity: isLoaded ? 1 : 0,
        transition: 'opacity 4s ease-out',
        imageRendering: 'optimizeQuality' as any,
        transform: 'translate3d(0, 0, 0.01px)',
        pointerEvents: 'none'
      }}
    >
      {/* Preload glitter image */}
      <img
        src="https://assets.codepen.io/13471/silver-glitter-background.png"
        className="absolute w-px h-px opacity-0"
        onLoad={() => setIsLoaded(true)}
        alt=""
        loading="lazy"
      />


      {/* Decorative Elements */}
      <motion.div
        className="absolute top-10 left-10 w-16 h-16 border border-white/20 rounded-full"
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 0.3, scale: 1 }}
        viewport={{ once: true }}
        animate={{
          rotate: 360,
        }}
        transition={{
          delay: 1.6,
          duration: 1,
          rotate: {
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }
        }}
      />

      <motion.div
        className="absolute top-20 right-20 w-8 h-8 border border-white/20 rounded-full"
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 0.2, scale: 1 }}
        viewport={{ once: true }}
        animate={{
          rotate: -360,
        }}
        transition={{
          delay: 1.8,
          duration: 1,
          rotate: {
            duration: 15,
            repeat: Infinity,
            ease: "linear"
          }
        }}
      />
    </div>
  )
}