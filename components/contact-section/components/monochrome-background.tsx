"use client"

import { useEffect, useRef, useState } from "react"

export function MonochromeBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const mouseRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animationId: number
    let time = 0

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY }
      setMousePos({ x: e.clientX, y: e.clientY })
    }

    const animate = () => {
      time += 0.008

      ctx.clearRect(0, 0, canvas.width, canvas.height)

      const centerX = canvas.width * 0.5
      const centerY = canvas.height * 0.5

      const mouseX = mouseRef.current.x
      const mouseY = mouseRef.current.y
      const mouseInfluence = 80
      const mouseDistX = (mouseX - centerX) * 0.0001
      const mouseDistY = (mouseY - centerY) * 0.0001

      // Fine-tuned circles for subtlety
      const circles = [
        { radius: 140, dots: 16, speed: 0.7 + mouseDistX, opacity: 0.85, size: 2.2 },
        { radius: 240, dots: 28, speed: -0.5 + mouseDistY, opacity: 0.65, size: 1.7 },
        { radius: 340, dots: 36, speed: 0.3 + mouseDistX * 0.5, opacity: 0.45, size: 1.4 },
      ]

      circles.forEach((circle, circleIndex) => {
        for (let i = 0; i < circle.dots; i++) {
          const angle = (i / circle.dots) * Math.PI * 2 + time * circle.speed

          const mouseDistance = Math.sqrt(Math.pow(mouseX - centerX, 2) + Math.pow(mouseY - centerY, 2))
          const mouseEffect = Math.max(0, 1 - mouseDistance / mouseInfluence) * 15

          const x = centerX + Math.cos(angle) * (circle.radius + mouseEffect)
          const y = centerY + Math.sin(angle) * (circle.radius + mouseEffect)

          const pulse = Math.sin(time * 1.2 + i * 0.1 + mouseEffect * 0.05) * 0.2 + 0.7
          const size = circle.size * pulse * (1 + mouseEffect * 0.01)
          const brightness = 70 + pulse * 28 + mouseEffect * 2.2
          const opacity = circle.opacity * pulse * 1.1

          ctx.fillStyle = `rgba(${brightness * 2.55}, ${brightness * 2.55}, ${brightness * 2.55}, ${opacity})`

          ctx.beginPath()
          ctx.arc(x, y, size, 0, Math.PI * 2)
          ctx.fill()

          if (mouseEffect > 3) {
            ctx.shadowColor = `rgba(${brightness * 2.55}, ${brightness * 2.55}, ${brightness * 2.55}, ${opacity})`
            ctx.shadowBlur = mouseEffect * 0.8
            ctx.beginPath()
            ctx.arc(x, y, size * 0.7, 0, Math.PI * 2)
            ctx.fill()
            ctx.shadowBlur = 0
          }
        }
      })

      // Center glow
      const pulse = Math.sin(time * 1.3) * 0.12 + 0.65;
      const baseRadius = 9;
      const radius = baseRadius * pulse;
      ctx.save();
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
      ctx.shadowColor = 'rgba(255,255,255,0.5)';
      ctx.shadowBlur = 10 * pulse;
      ctx.globalAlpha = 0.6 + 0.1 * Math.sin(time * 2);
      ctx.fillStyle = 'white';
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;
      ctx.restore();

      // Draw orbiting electrons (dots) - synced, always 120 degrees apart
      const electronCount = 3;
      const orbitRadius = 24;
      const baseAngle = time * 1.2; // All electrons move together
      // Beam animation parameters
      const beamLength = 48;
      const beamWidth = 5;
      const beamPulse = (Math.sin(time * 1.2) + 1) / 2;
      for (let i = 0; i < electronCount; i++) {
        const angle = baseAngle + (i * (Math.PI * 2)) / electronCount;
        const ex = centerX + Math.cos(angle) * orbitRadius;
        const ey = centerY + Math.sin(angle) * orbitRadius;

        // Draw beam of light
        ctx.save();
        ctx.globalAlpha = 0.28 + 0.18 * beamPulse;
        const grad = ctx.createLinearGradient(
          ex,
          ey,
          ex + Math.cos(angle) * beamLength,
          ey + Math.sin(angle) * beamLength
        );
        grad.addColorStop(0, 'rgba(255,255,255,0.5)');
        grad.addColorStop(0.5, 'rgba(255,255,255,0.13)');
        grad.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.strokeStyle = grad;
        ctx.lineWidth = beamWidth * (0.7 + 0.3 * beamPulse);
        ctx.beginPath();
        ctx.moveTo(ex, ey);
        ctx.lineTo(
          ex + Math.cos(angle) * beamLength * (0.7 + 0.3 * beamPulse),
          ey + Math.sin(angle) * beamLength * (0.7 + 0.3 * beamPulse)
        );
        ctx.shadowColor = 'rgba(255,255,255,0.3)';
        ctx.shadowBlur = 7 * beamPulse;
        ctx.stroke();
        ctx.shadowBlur = 0;
        ctx.globalAlpha = 1;
        ctx.restore();

        // Draw electron
        ctx.save();
        ctx.beginPath();
        ctx.arc(ex, ey, 3, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,255,255,0.85)';
        ctx.shadowColor = 'rgba(255,255,255,0.7)';
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.restore();
      }

      // Mouse particles: reduce count and opacity
      if (mouseX > 0 && mouseY > 0) {
        const mouseParticles = 5
        for (let i = 0; i < mouseParticles; i++) {
          const angle = (i / mouseParticles) * Math.PI * 2 + time * 1.2
          const radius = 18 + Math.sin(time * 1.5 + i * 0.5) * 7
          const x = mouseX + Math.cos(angle) * radius
          const y = mouseY + Math.sin(angle) * radius
          const size = 1 + Math.sin(time * 2.2 + i * 0.8) * 0.3
          const opacity = 0.22 + Math.sin(time * 1.3 + i * 0.6) * 0.13
          const brightness = 60 + Math.sin(time * 0.8 + i * 0.3) * 12
          ctx.fillStyle = `rgba(${brightness * 2.55}, ${brightness * 2.55}, ${brightness * 2.55}, ${opacity})`
          ctx.beginPath()
          ctx.arc(x, y, size, 0, Math.PI * 2)
          ctx.fill()
          ctx.shadowColor = `rgba(${brightness * 2.55}, ${brightness * 2.55}, ${brightness * 2.55}, ${opacity * 0.4})`
          ctx.shadowBlur = 2
          ctx.beginPath()
          ctx.arc(x, y, size * 0.5, 0, Math.PI * 2)
          ctx.fill()
          ctx.shadowBlur = 0
        }
      }

      animationId = requestAnimationFrame(animate)
    }

    resize()
    animate()

    window.addEventListener("resize", resize)
    window.addEventListener("mousemove", handleMouseMove)

    return () => {
      window.removeEventListener("resize", resize)
      window.removeEventListener("mousemove", handleMouseMove)
      cancelAnimationFrame(animationId)
    }
  }, [])

  return (
    <>
      <canvas
        ref={canvasRef}
        className="fixed inset-0 w-full h-full -z-10"
        style={{ background: "#000000" }}
      />
      {/* Center circle trigger overlay */}
      <div
        style={{
          position: 'fixed',
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)',
          width: 44,
          height: 44,
          zIndex: 50,
          borderRadius: '50%',
          cursor: 'pointer',
          background: 'transparent',
        }}
        aria-label="Switch theme"
        title="Switch theme"
        tabIndex={0}
        onClick={() => typeof window !== 'undefined' && window.onCenterCircleClick && window.onCenterCircleClick()}
        onKeyDown={e => {
          if (e.key === 'Enter' || e.key === ' ') {
            typeof window !== 'undefined' && window.onCenterCircleClick && window.onCenterCircleClick();
          }
        }}
      />
    </>
  )
}
