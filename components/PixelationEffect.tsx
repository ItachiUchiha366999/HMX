"use client"

import React, { useRef, useEffect, useState } from 'react'
import { gsap } from 'gsap'

interface PixelationEffectProps {
  imageSrc: string
  hoverImageSrc?: string
  alt: string
  className?: string
  isHovering: boolean
  onHover: () => void
  onLeave: () => void
}

export function PixelationEffect({
  imageSrc,
  hoverImageSrc,
  alt,
  className,
  isHovering,
  onHover,
  onLeave
}: PixelationEffectProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [imageLoaded, setImageLoaded] = useState(false)
  const [hoverImageLoaded, setHoverImageLoaded] = useState(false)
  // Animation states
  const [dissolveProgress, setDissolveProgress] = useState(0)
  const [parallaxOffset, setParallaxOffset] = useState({ x: 0, y: 0 })

  const timelineRef = useRef<gsap.core.Timeline | null>(null)

  // Generate unique filter ID to avoid conflicts
  const filterId = `turbulent-dissolve-${Math.random().toString(36).substr(2, 9)}`

  // Mouse movement tracking for parallax
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect()
        const centerX = rect.left + rect.width / 2
        const centerY = rect.top + rect.height / 2

        const mouseX = (e.clientX - centerX) / rect.width
        const mouseY = (e.clientY - centerY) / rect.height

        if (isHovering) {
          // Active parallax during hover
          setParallaxOffset({
            x: mouseX * 15, // Kuro2 - moderate movement
            y: mouseY * 15
          })
        } else {
          // Subtle movement even when not hovering
          setParallaxOffset({
            x: mouseX * 5,
            y: mouseY * 5
          })
        }
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [isHovering])

  // GSAP timeline for dissolve animations
  useEffect(() => {
    if (timelineRef.current) {
      timelineRef.current.kill()
    }

    if (isHovering && hoverImageSrc) {
      // Create hover-in timeline
      const tl = gsap.timeline()

      // Dissolve transition (0 to 2 reveals the image) - Faster animation
      tl.to({ progress: dissolveProgress }, {
        progress: 2,
        duration: 0.6,
        ease: "power2.inOut",
        onUpdate: function() {
          setDissolveProgress(this.targets()[0].progress)
        }
      })

      timelineRef.current = tl
    } else {
      // Create hover-out timeline
      const tl = gsap.timeline()

      // Reverse dissolve transition - Faster animation
      tl.to({ progress: dissolveProgress }, {
        progress: 0,
        duration: 0.5,
        ease: "power2.inOut",
        onUpdate: function() {
          setDissolveProgress(this.targets()[0].progress)
        }
      })

      timelineRef.current = tl
    }

    return () => {
      if (timelineRef.current) {
        timelineRef.current.kill()
      }
    }
  }, [isHovering, hoverImageSrc])

  // Image loading handlers
  useEffect(() => {
    const img = new Image()
    img.onload = () => setImageLoaded(true)
    img.src = imageSrc
  }, [imageSrc])

  useEffect(() => {
    if (!hoverImageSrc) return
    const img = new Image()
    img.onload = () => setHoverImageLoaded(true)
    img.src = hoverImageSrc
  }, [hoverImageSrc])


  // Cleanup
  useEffect(() => {
    return () => {
      if (timelineRef.current) {
        timelineRef.current.kill()
      }
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className={`relative ${className}`}
      style={{ overflow: 'hidden' }}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
    >
      {/* SVG Filter Definition */}
      <svg
        style={{ position: 'absolute', width: 0, height: 0 }}
        aria-hidden="true"
      >
        <defs>
          {/* Filter for revealing hover image */}
          <filter id={filterId} x="0%" y="0%" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.012" />
            <feColorMatrix type="luminanceToAlpha" />
            <feComponentTransfer>
              <feFuncA type="linear" slope={dissolveProgress} />
            </feComponentTransfer>
            <feGaussianBlur stdDeviation="1" />
            <feComposite operator="in" in="SourceGraphic" />
          </filter>

          {/* Filter for hiding base image (reverse dissolve) */}
          <filter id={`${filterId}-reverse`} x="0%" y="0%" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.012" />
            <feColorMatrix type="luminanceToAlpha" />
            <feComponentTransfer>
              <feFuncA type="linear" slope={2 - dissolveProgress} />
            </feComponentTransfer>
            <feGaussianBlur stdDeviation="1" />
            <feComposite operator="in" in="SourceGraphic" />
          </filter>
        </defs>
      </svg>

      {/* Base Image with reverse dissolve filter */}
      <div className="absolute inset-0">
        <img
          src={imageSrc}
          alt={alt}
          className="w-full h-full object-cover"
          style={{
            filter: `url(#${filterId}-reverse)`,
            opacity: imageLoaded ? 1 : 0,
            transition: 'opacity 0.3s ease'
          }}
        />
      </div>

      {/* Hover Image with dissolve filter */}
      {hoverImageSrc && (
        <div
          className="absolute inset-0"
          style={{
            transform: `translate(${parallaxOffset.x}px, ${parallaxOffset.y}px)`,
            transition: isHovering ? 'none' : 'transform 0.5s ease'
          }}
        >
          <img
            src={hoverImageSrc}
            alt={`${alt} hover`}
            className="w-full h-full object-cover"
            style={{
              filter: `url(#${filterId})`,
              opacity: hoverImageLoaded ? 1 : 0,
              transition: 'opacity 0.3s ease'
            }}
          />
        </div>
      )}

      {/* Loading fallback */}
      {!imageLoaded && (
        <div className="absolute inset-0 bg-gray-800/20 animate-pulse flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-gray-400 border-t-transparent rounded-full animate-spin" />
        </div>
      )}
    </div>
  )
}