"use client"

import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

interface GlitteryBackgroundProps {
  className?: string
  showHanumatrixText?: boolean
  showSocialIcons?: boolean
  children?: React.ReactNode
}

export default function GlitteryBackground({
  className = "",
  showHanumatrixText = true,
  showSocialIcons = true,
  children
}: GlitteryBackgroundProps) {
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
      className={`relative w-full h-full overflow-hidden cursor-pointer ${className}`}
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

      {/* Hanumatrix Text */}
      {showHanumatrixText && (
        <motion.div
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: isLoaded ? 1 : 0 }}
          transition={{ delay: 1, duration: 2 }}
        >
          <svg
            viewBox="-50 0 100 20"
            className="w-64 h-16"
            style={{
              mixBlendMode: 'color-dodge',
              fill: '#908190',
              opacity: Math.max(0, 1.5 - fromCenter),
              filter: 'drop-shadow(0 0 30px black) drop-shadow(0 0 10px black) brightness(1.3)',
            }}
          >
            <text x="0" y="15" textAnchor="middle" style={{ fontFamily: '"Cinzel", sans-serif' }}>
              Hanumatrix
            </text>
          </svg>
        </motion.div>
      )}

      {/* Social Icons */}
      {showSocialIcons && (
        <>
          <motion.a
            href="https://twitter.com/simeydotme"
            className="absolute bottom-10 right-10 w-6 h-6 z-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 2 }}
          >
            <svg
              viewBox="0 0 24 24"
              className="w-full h-full"
              style={{
                strokeWidth: 1.25,
                stroke: 'cyan',
                fill: 'none',
                strokeLinecap: 'round',
                strokeLinejoin: 'round',
              }}
            >
              <path stroke="none" d="M0 0h24v24H0z" fill="none" />
              <path d="M22 4.01c-1 .49-1.98 .689-3 .99c-1.121-1.265-2.783-1.335-4.38-.737s-2.643 2.06-2.62 3.737v1c-3.245 .083-6.135-1.395-8-4c0 0-4.182 7.433 4 11c-1.872 1.247-3.739 2.088-6 2c3.308 1.803 6.913 2.423 10.034 1.517c3.58-1.04 6.522-3.723 7.651-7.742a13.84 13.84 0 0 0 .497-3.753c-.002-.249 1.51-2.772 1.818-4.013z" />
            </svg>
          </motion.a>

          <motion.a
            href="https://github.com/simeydotme"
            className="absolute bottom-10 right-16 w-6 h-6 z-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0, duration: 2 }}
          >
            <svg
              viewBox="0 0 24 24"
              className="w-full h-full"
              style={{
                strokeWidth: 1.25,
                stroke: 'cyan',
                fill: 'none',
                strokeLinecap: 'round',
                strokeLinejoin: 'round',
              }}
            >
              <path stroke="none" d="M0 0h24v24H0z" fill="none" />
              <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2c2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2a4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0c-2.4-1.6-3.5-1.3-3.5-1.3a4.2 4.2 0 0 0-.1 3.2a4.6 4.6 0 0 0-1.3 3.2c0 4.6 2.7 5.7 5.5 6c-.6 .6-.6 1.2-.5 2v3.5" />
            </svg>
          </motion.a>
        </>
      )}

      {/* Children content */}
      {children && (
        <div className="relative z-10 w-full h-full">
          {children}
        </div>
      )}
    </div>
  )
}