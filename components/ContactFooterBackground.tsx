"use client"

import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

export default function ContactFooterBackground() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [mousePosition, setMousePosition] = useState({ x: 0.5, y: 0.75 })
  const [fromCenter, setFromCenter] = useState(0.5)
  const [isLoaded, setIsLoaded] = useState(false)
  const [interacted, setInteracted] = useState(false)
  const animationRef = useRef<number>()

  // Calculate distance from center (exact conversion from original)
  const calculateFromCenter = ({ x, y }: { x: number; y: number }) => {
    return Math.min(Math.max(0, Math.sqrt((y - 0.5) * (y - 0.5) + (x - 0.5) * (x - 0.5)) / 0.5), 1)
  }

  // Handle mouse movement (converted from jQuery pointermove)
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return

    setInteracted(true)
    const rect = containerRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height

    const newPosition = { x, y }
    const newFromCenter = calculateFromCenter(newPosition)

    setMousePosition(newPosition)
    setFromCenter(newFromCenter)
  }

  // Intro animation effect (converted from jQuery animate)
  useEffect(() => {
    let animationValue = 0
    const animate = () => {
      if (!interacted && isLoaded) {
        animationValue += 0.02 // Equivalent to 8000ms duration with Math.PI*3
        const x = (Math.cos(animationValue) + 1.5) / 3
        const y = (Math.sin(animationValue) + 2) / 4

        const newPosition = { x, y }
        const newFromCenter = calculateFromCenter(newPosition)

        setMousePosition(newPosition)
        setFromCenter(newFromCenter)

        animationRef.current = requestAnimationFrame(animate)
      }
    }

    if (isLoaded) {
      animationRef.current = requestAnimationFrame(animate)
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [isLoaded, interacted])

  // Loading effect (converted from img.on("load"))
  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 500)
    return () => clearTimeout(timer)
  }, [])

  // Dynamic CSS variables (exact conversion from original CSS)
  const dynamicStyles = {
    '--bgoffsetx': `${2.9 * mousePosition.x}px`,
    '--bgoffsety': `${4.3 * mousePosition.y}px`,
    '--pointerx': `${100 * mousePosition.x}%`,
    '--pointery': `${100 * mousePosition.y}%`,
    '--s': `${90 * fromCenter}%`,
  } as React.CSSProperties

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full overflow-hidden cursor-pointer"
      style={{
        ...dynamicStyles,
        background: `
          linear-gradient(135deg, hsl(28deg var(--s) 15%), hsl(198deg var(--s) 15%)),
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
      }}
      onMouseMove={handleMouseMove}
    >
      {/* Preload glitter image */}
      <img
        src="https://assets.codepen.io/13471/silver-glitter-background.png"
        className="absolute w-px h-px opacity-0"
        onLoad={() => setIsLoaded(true)}
        alt=""
      />
    </div>
  )
}