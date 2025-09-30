"use client"

import React, { useRef, useEffect, useState } from 'react'
import { gsap } from 'gsap'

interface EnhancedPixelationEffectProps {
  baseImage: string        // KURO.png - always visible
  hoverImage: string      // Kuro2.png - appears on hover
  textOverlay: string     // Kuro3.png - text image with parallax
  alt: string
  className?: string
  isHovering: boolean
  onHover: () => void
  onLeave: () => void
  transitionType?: 'grid' | 'diagonal' | 'radial'
  pixelSize?: number
  parallaxIntensity?: number
}

export function EnhancedPixelationEffect({
  baseImage,
  hoverImage,
  textOverlay,
  alt,
  className,
  isHovering,
  onHover,
  onLeave,
  transitionType = 'grid',
  pixelSize = 4,
  parallaxIntensity = 0.02
}: EnhancedPixelationEffectProps) {
  // Canvas refs for multi-layer architecture
  const containerRef = useRef<HTMLDivElement>(null)
  const baseCanvasRef = useRef<HTMLCanvasElement>(null)
  const transitionCanvasRef = useRef<HTMLCanvasElement>(null)
  const overlayCanvasRef = useRef<HTMLCanvasElement>(null)

  // Image refs
  const baseImageRef = useRef<HTMLImageElement>(null)
  const hoverImageRef = useRef<HTMLImageElement>(null)
  const textImageRef = useRef<HTMLImageElement>(null)

  // State management
  const [imagesLoaded, setImagesLoaded] = useState({ base: false, hover: false, text: false })
  const [transitionProgress, setTransitionProgress] = useState(0)
  const [textOpacity, setTextOpacity] = useState(0)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  // GSAP refs
  const timelineRef = useRef<gsap.core.Timeline | null>(null)
  const pixelatedCache = useRef<{ [key: string]: ImageData }>({})

  // Performance optimization refs
  const offscreenCanvasRef = useRef<OffscreenCanvas | null>(null)
  const animationFrameRef = useRef<number | null>(null)

  // Handle image loading
  useEffect(() => {
    const checkImageLoad = (type: 'base' | 'hover' | 'text', img: HTMLImageElement) => {
      const handleLoad = () => {
        setImagesLoaded(prev => ({ ...prev, [type]: true }))
      }

      if (img.complete && img.naturalWidth > 0) {
        handleLoad()
      } else {
        img.addEventListener('load', handleLoad)
        return () => img.removeEventListener('load', handleLoad)
      }
    }

    if (baseImageRef.current) checkImageLoad('base', baseImageRef.current)
    if (hoverImageRef.current) checkImageLoad('hover', hoverImageRef.current)
    if (textImageRef.current) checkImageLoad('text', textImageRef.current)
  }, [baseImage, hoverImage, textOverlay])

  // Mouse movement tracking for parallax
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current && isHovering) {
        const rect = containerRef.current.getBoundingClientRect()
        const centerX = rect.left + rect.width / 2
        const centerY = rect.top + rect.height / 2

        setMousePosition({
          x: (e.clientX - centerX) * parallaxIntensity,
          y: (e.clientY - centerY) * parallaxIntensity
        })
      }
    }

    if (isHovering) {
      window.addEventListener('mousemove', handleMouseMove)
      return () => window.removeEventListener('mousemove', handleMouseMove)
    } else {
      setMousePosition({ x: 0, y: 0 })
    }
  }, [isHovering, parallaxIntensity])

  // Main GSAP timeline for smooth transitions
  useEffect(() => {
    if (!timelineRef.current) {
      timelineRef.current = gsap.timeline({ paused: true })
        .to({ progress: 0 }, {
          progress: 1,
          duration: 0.8,
          ease: "power2.inOut",
          onUpdate: function() {
            setTransitionProgress(this.targets()[0].progress)
          }
        })
        .to({ opacity: 0 }, {
          opacity: 1,
          duration: 0.4,
          ease: "power2.out",
          onUpdate: function() {
            setTextOpacity(this.targets()[0].opacity)
          }
        }, "-=0.2")
    }

    if (isHovering) {
      timelineRef.current.play()
    } else {
      timelineRef.current.reverse()
    }

    return () => {
      if (timelineRef.current) {
        timelineRef.current.kill()
        timelineRef.current = null
      }
    }
  }, [isHovering])

  // Create pixelated version of an image using OffscreenCanvas for performance
  const createPixelatedImage = (img: HTMLImageElement, width: number, height: number): ImageData | null => {
    const cacheKey = `${img.src}-${width}-${height}-${pixelSize}`

    // Return cached version if available
    if (pixelatedCache.current[cacheKey]) {
      return pixelatedCache.current[cacheKey]
    }

    try {
      // Check if OffscreenCanvas is supported
      if (typeof OffscreenCanvas !== 'undefined') {
        if (!offscreenCanvasRef.current) {
          offscreenCanvasRef.current = new OffscreenCanvas(width, height)
        }

        const offscreenCtx = offscreenCanvasRef.current.getContext('2d')
        if (offscreenCtx) {
          offscreenCanvasRef.current.width = width
          offscreenCanvasRef.current.height = height

          const gridWidth = Math.floor(width / pixelSize)
          const gridHeight = Math.floor(height / pixelSize)

          // Create smaller canvas for downscaling
          const smallCanvas = new OffscreenCanvas(gridWidth, gridHeight)
          const smallCtx = smallCanvas.getContext('2d')!

          // Draw scaled down version
          smallCtx.imageSmoothingEnabled = false
          smallCtx.drawImage(img, 0, 0, gridWidth, gridHeight)

          // Scale back up for pixelated effect
          offscreenCtx.imageSmoothingEnabled = false
          offscreenCtx.clearRect(0, 0, width, height)
          offscreenCtx.drawImage(smallCanvas, 0, 0, width, height)

          const imageData = offscreenCtx.getImageData(0, 0, width, height)

          // Cache for future use
          pixelatedCache.current[cacheKey] = imageData

          return imageData
        }
      }

      // Fallback to regular canvas
      throw new Error('OffscreenCanvas not supported')
    } catch (error) {
      // Fallback to regular canvas if OffscreenCanvas not supported
      const tempCanvas = document.createElement('canvas')
      const tempCtx = tempCanvas.getContext('2d')!
      tempCanvas.width = width
      tempCanvas.height = height

      const gridWidth = Math.floor(width / pixelSize)
      const gridHeight = Math.floor(height / pixelSize)

      const smallCanvas = document.createElement('canvas')
      const smallCtx = smallCanvas.getContext('2d')!
      smallCanvas.width = gridWidth
      smallCanvas.height = gridHeight

      smallCtx.imageSmoothingEnabled = false
      smallCtx.drawImage(img, 0, 0, gridWidth, gridHeight)

      tempCtx.imageSmoothingEnabled = false
      tempCtx.drawImage(smallCanvas, 0, 0, width, height)

      const imageData = tempCtx.getImageData(0, 0, width, height)
      pixelatedCache.current[cacheKey] = imageData

      return imageData
    }
  }

  // Grid-based transition rendering
  const renderGridTransition = (ctx: CanvasRenderingContext2D, baseImg: HTMLImageElement, hoverImg: HTMLImageElement) => {
    const width = ctx.canvas.width
    const height = ctx.canvas.height
    const gridSize = pixelSize * 2 // Larger grid for transition effect
    const cols = Math.ceil(width / gridSize)
    const rows = Math.ceil(height / gridSize)

    ctx.clearRect(0, 0, width, height)

    // Draw base image first
    ctx.drawImage(baseImg, 0, 0, width, height)

    // Draw grid transition
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const x = col * gridSize
        const y = row * gridSize

        // Staggered transition based on position
        const delay = (row + col) * 0.1
        const adjustedProgress = Math.max(0, Math.min(1, transitionProgress * 1.5 - delay))

        if (adjustedProgress > 0) {
          // Create pixelated square
          const pixelatedSize = Math.max(1, gridSize * (1 - adjustedProgress * 0.8))
          const centerX = x + gridSize / 2
          const centerY = y + gridSize / 2

          ctx.save()
          ctx.beginPath()
          ctx.rect(
            centerX - pixelatedSize / 2,
            centerY - pixelatedSize / 2,
            pixelatedSize,
            pixelatedSize
          )
          ctx.clip()

          // Draw hover image in this region
          ctx.drawImage(hoverImg, 0, 0, width, height)
          ctx.restore()
        }
      }
    }
  }

  // Optimized rendering with requestAnimationFrame and debouncing
  const renderFrame = React.useCallback(() => {
    if (!imagesLoaded.base || !imagesLoaded.hover || !imagesLoaded.text) return

    const baseCanvas = baseCanvasRef.current
    const transitionCanvas = transitionCanvasRef.current
    const overlayCanvas = overlayCanvasRef.current
    const baseImg = baseImageRef.current
    const hoverImg = hoverImageRef.current
    const textImg = textImageRef.current

    if (!baseCanvas || !transitionCanvas || !overlayCanvas || !baseImg || !hoverImg || !textImg) return

    const baseCtx = baseCanvas.getContext('2d')
    const transitionCtx = transitionCanvas.getContext('2d')
    const overlayCtx = overlayCanvas.getContext('2d')

    if (!baseCtx || !transitionCtx || !overlayCtx) return

    // Get dimensions
    const rect = baseCanvas.getBoundingClientRect()
    const width = Math.floor(rect.width)
    const height = Math.floor(rect.height)

    // Only resize if dimensions changed
    if (baseCanvas.width !== width || baseCanvas.height !== height) {
      ;[baseCanvas, transitionCanvas, overlayCanvas].forEach(canvas => {
        canvas.width = width
        canvas.height = height
      })
    }

    // Render base image (always visible)
    baseCtx.clearRect(0, 0, width, height)
    baseCtx.drawImage(baseImg, 0, 0, width, height)

    // Render transition effect
    if (transitionProgress > 0) {
      renderGridTransition(transitionCtx, baseImg, hoverImg)
    } else {
      transitionCtx.clearRect(0, 0, width, height)
    }

    // Render text overlay with parallax
    overlayCtx.clearRect(0, 0, width, height)
    if (textOpacity > 0) {
      overlayCtx.globalAlpha = textOpacity
      overlayCtx.drawImage(
        textImg,
        mousePosition.x,
        mousePosition.y,
        width,
        height
      )
      overlayCtx.globalAlpha = 1
    }
  }, [imagesLoaded, transitionProgress, textOpacity, mousePosition, pixelSize])

  // Debounced rendering effect
  useEffect(() => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current)
    }

    animationFrameRef.current = requestAnimationFrame(renderFrame)

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [renderFrame])

  // Cleanup effect
  useEffect(() => {
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
      // Clear cache on unmount
      pixelatedCache.current = {}
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className={`relative ${className}`}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
    >
      {/* Hidden images for loading */}
      <img
        ref={baseImageRef}
        src={baseImage}
        alt={alt}
        className="invisible absolute"
        crossOrigin="anonymous"
      />
      <img
        ref={hoverImageRef}
        src={hoverImage}
        alt={`${alt} hover`}
        className="invisible absolute"
        crossOrigin="anonymous"
      />
      <img
        ref={textImageRef}
        src={textOverlay}
        alt={`${alt} text`}
        className="invisible absolute"
        crossOrigin="anonymous"
      />

      {/* Multi-canvas layer system */}
      <div className="relative w-full h-full">
        {/* Base image canvas */}
        <canvas
          ref={baseCanvasRef}
          className="absolute inset-0 w-full h-full"
          style={{ zIndex: 1 }}
        />

        {/* Transition effect canvas */}
        <canvas
          ref={transitionCanvasRef}
          className="absolute inset-0 w-full h-full"
          style={{ zIndex: 2 }}
        />

        {/* Text overlay canvas */}
        <canvas
          ref={overlayCanvasRef}
          className="absolute inset-0 w-full h-full"
          style={{ zIndex: 3 }}
        />
      </div>

      {/* Loading fallback */}
      {!imagesLoaded.base && (
        <img
          src={baseImage}
          alt={alt}
          className="absolute inset-0 w-full h-full object-contain opacity-50"
        />
      )}
    </div>
  )
}