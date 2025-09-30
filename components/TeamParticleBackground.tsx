"use client"

import React, { useEffect, useRef } from 'react'

export function TeamParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    // Particle system
    const particles: Array<{
      x: number
      y: number
      size: number
      speedX: number
      speedY: number
      opacity: number
      color: string
      type: 'dot' | 'line' | 'cross'
    }> = []

    const colors = ['#6D4BE7', '#826DFF', '#A395DF', '#9F91DE', '#E9A742', '#038C36']

    // Create particles
    for (let i = 0; i < 150; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 3 + 1,
        speedX: (Math.random() - 0.5) * 0.5,
        speedY: (Math.random() - 0.5) * 0.5,
        opacity: Math.random() * 0.5 + 0.1,
        color: colors[Math.floor(Math.random() * colors.length)],
        type: ['dot', 'line', 'cross'][Math.floor(Math.random() * 3)] as 'dot' | 'line' | 'cross'
      })
    }

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particles.forEach((particle) => {
        // Update position
        particle.x += particle.speedX
        particle.y += particle.speedY

        // Wrap around screen
        if (particle.x > canvas.width) particle.x = 0
        if (particle.x < 0) particle.x = canvas.width
        if (particle.y > canvas.height) particle.y = 0
        if (particle.y < 0) particle.y = canvas.height

        // Set style
        ctx.globalAlpha = particle.opacity
        ctx.fillStyle = particle.color
        ctx.strokeStyle = particle.color
        ctx.lineWidth = 1

        // Draw based on type
        switch (particle.type) {
          case 'dot':
            ctx.beginPath()
            ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
            ctx.fill()
            break

          case 'line':
            ctx.beginPath()
            ctx.moveTo(particle.x - particle.size, particle.y)
            ctx.lineTo(particle.x + particle.size, particle.y)
            ctx.stroke()
            break

          case 'cross':
            ctx.beginPath()
            ctx.moveTo(particle.x - particle.size, particle.y)
            ctx.lineTo(particle.x + particle.size, particle.y)
            ctx.moveTo(particle.x, particle.y - particle.size)
            ctx.lineTo(particle.x, particle.y + particle.size)
            ctx.stroke()
            break
        }
      })

      requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener('resize', resizeCanvas)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 1 }}
    />
  )
}