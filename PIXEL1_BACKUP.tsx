"use client"

import React, { useRef, useEffect, useState } from 'react'

interface PixelationEffectProps {
  imageSrc: string
  alt: string
  className?: string
  isHovering: boolean
  onHover: () => void
  onLeave: () => void
}

export function PixelationEffect({
  imageSrc,
  alt,
  className,
  isHovering,
  onHover,
  onLeave
}: PixelationEffectProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const imageRef = useRef<HTMLImageElement>(null)
  const [imageLoaded, setImageLoaded] = useState(false)

  // Simple retro pixelation
  useEffect(() => {
    const canvas = canvasRef.current
    const image = imageRef.current
    if (!canvas || !image || !imageLoaded) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Set canvas size
    canvas.width = canvas.offsetWidth
    canvas.height = canvas.offsetHeight

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    if (!isHovering) {
      // Show normal image
      ctx.imageSmoothingEnabled = true
      ctx.drawImage(image, 0, 0, canvas.width, canvas.height)
      return
    }

    // Retro pixelation effect
    const pixelSize = 3.6
    ctx.imageSmoothingEnabled = false

    // Draw small then scale up for pixelation
    const smallWidth = Math.floor(canvas.width / pixelSize)
    const smallHeight = Math.floor(canvas.height / pixelSize)

    // Create small version
    const smallCanvas = document.createElement('canvas')
    const smallCtx = smallCanvas.getContext('2d')!
    smallCanvas.width = smallWidth
    smallCanvas.height = smallHeight

    // Draw image small
    smallCtx.imageSmoothingEnabled = false
    smallCtx.drawImage(image, 0, 0, smallWidth, smallHeight)

    // Scale up the small image to create pixels
    ctx.imageSmoothingEnabled = false
    ctx.drawImage(smallCanvas, 0, 0, canvas.width, canvas.height)

  }, [isHovering, imageLoaded])

  // Handle image loading
  useEffect(() => {
    const image = imageRef.current
    if (!image) return

    const handleLoad = () => {
      setImageLoaded(true)
    }

    const handleError = () => {
      setImageLoaded(false)
    }

    if (image.complete && image.naturalWidth > 0) {
      handleLoad()
    } else {
      image.addEventListener('load', handleLoad)
      image.addEventListener('error', handleError)
    }

    return () => {
      image.removeEventListener('load', handleLoad)
      image.removeEventListener('error', handleError)
    }
  }, [imageSrc])

  return (
    <div
      className={`relative ${className}`}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
    >
      {/* Hidden image for reference */}
      <img
        ref={imageRef}
        src={imageSrc}
        alt={alt}
        className="invisible absolute"
        crossOrigin="anonymous"
      />

      {/* Canvas for pixelation */}
      <canvas
        ref={canvasRef}
        className="w-full h-full transition-all duration-300"
        style={{
          imageRendering: 'pixelated' as any
        } as React.CSSProperties}
      />

      {/* Fallback while loading */}
      {!imageLoaded && (
        <img
          src={imageSrc}
          alt={alt}
          className="absolute inset-0 w-full h-full object-contain opacity-50"
        />
      )}
    </div>
  )
}