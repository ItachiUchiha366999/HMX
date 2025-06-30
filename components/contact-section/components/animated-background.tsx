"use client"

import { useEffect, useRef, useState } from "react"

export function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const mouseRef = useRef({ x: 0, y: 0 })
  const [isMoving, setIsMoving] = useState(false);
  const [lastMove, setLastMove] = useState(Date.now());
  const [moveSpeed, setMoveSpeed] = useState(0);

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

    const colorSets = [
      // blue
      {
        orb: 'rgba(59,130,246,1)',
        beam: 'rgba(59,130,246,0.7)',
        beamMid: 'rgba(59,130,246,0.25)',
        beamEnd: 'rgba(59,130,246,0)',
        particle: 'rgba(59,130,246,',
      },
      // red
      {
        orb: 'rgba(239,68,68,1)',
        beam: 'rgba(239,68,68,0.7)',
        beamMid: 'rgba(239,68,68,0.25)',
        beamEnd: 'rgba(239,68,68,0)',
        particle: 'rgba(239,68,68,',
      },
      // purple
      {
        orb: 'rgba(162,28,175,1)',
        beam: 'rgba(162,28,175,0.7)',
        beamMid: 'rgba(162,28,175,0.25)',
        beamEnd: 'rgba(162,28,175,0)',
        particle: 'rgba(162,28,175,',
      },
    ];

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

      const circles = [
        { radius: 120, dots: 20, speed: 1 + mouseDistX, opacity: 0.8, size: 2 },
        { radius: 200, dots: 32, speed: -0.8 + mouseDistY, opacity: 0.6, size: 1.8 },
        { radius: 280, dots: 44, speed: 0.6 + mouseDistX * 0.5, opacity: 0.5, size: 1.5 },
        { radius: 360, dots: 56, speed: -0.4 + mouseDistY * 0.5, opacity: 0.4, size: 1.2 },
        { radius: 440, dots: 68, speed: 0.3 + mouseDistX * 0.3, opacity: 0.3, size: 1 },
      ]

      circles.forEach((circle, circleIndex) => {
        for (let i = 0; i < circle.dots; i++) {
          const angle = (i / circle.dots) * Math.PI * 2 + time * circle.speed
          const mouseDistance = Math.sqrt(Math.pow(mouseX - centerX, 2) + Math.pow(mouseY - centerY, 2))
          const mouseEffect = Math.max(0, 1 - mouseDistance / mouseInfluence) * 15
          const x = centerX + Math.cos(angle) * (circle.radius + mouseEffect)
          const y = centerY + Math.sin(angle) * (circle.radius + mouseEffect)
          const pulse = Math.sin(time * 1.5 + i * 0.1 + mouseEffect * 0.05) * 0.3 + 0.8
          const size = circle.size * pulse * (1 + mouseEffect * 0.015)
          // Color cycling for each ring
          const colorIdx = circleIndex % colorSets.length
          ctx.fillStyle = colorSets[colorIdx].particle + (circle.opacity * pulse) + ")"
          ctx.beginPath()
          ctx.arc(x, y, size, 0, Math.PI * 2)
          ctx.fill()
          if (mouseEffect > 3) {
            ctx.shadowColor = colorSets[colorIdx].particle + (circle.opacity * pulse) + ")"
            ctx.shadowBlur = mouseEffect * 0.8
            ctx.beginPath()
            ctx.arc(x, y, size * 0.7, 0, Math.PI * 2)
            ctx.fill()
            ctx.shadowBlur = 0
          }
        }
      })

      // Draw a colored pulsating glowing circle at the center (smaller, atom-like)
      const pulse = Math.sin(time * 2) * 0.15 + 0.7; // Smaller pulsation
      const baseRadius = 10;
      const radius = baseRadius * pulse;
      ctx.save();
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
      ctx.shadowColor = 'rgba(255,255,255,0.8)';
      ctx.shadowBlur = 16 * pulse;
      ctx.globalAlpha = 0.8 + 0.2 * Math.sin(time * 2);
      ctx.fillStyle = 'white';
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;
      ctx.restore();

      // Draw orbiting colored electrons (dots) - synced, always 120 degrees apart
      const electronCount = 3;
      const orbitRadius = 24;
      const baseAngle = time * 1.2; // All electrons move together
      // Beam animation parameters
      const beamLength = 60;
      const beamWidth = 7;
      const beamPulse = (Math.sin(time * 2) + 1) / 2; // 0 to 1, smooth periodic
      for (let i = 0; i < electronCount; i++) {
        const angle = baseAngle + (i * (Math.PI * 2)) / electronCount;
        const ex = centerX + Math.cos(angle) * orbitRadius;
        const ey = centerY + Math.sin(angle) * orbitRadius;
        // Draw colored beam of light
        ctx.save();
        ctx.globalAlpha = 0.45 + 0.35 * beamPulse;
        const grad = ctx.createLinearGradient(
          ex,
          ey,
          ex + Math.cos(angle) * beamLength,
          ey + Math.sin(angle) * beamLength
        );
        grad.addColorStop(0, colorSets[i].beam);
        grad.addColorStop(0.5, colorSets[i].beamMid);
        grad.addColorStop(1, colorSets[i].beamEnd);
        ctx.strokeStyle = grad;
        ctx.lineWidth = beamWidth * (0.7 + 0.3 * beamPulse);
        ctx.beginPath();
        ctx.moveTo(ex, ey);
        ctx.lineTo(
          ex + Math.cos(angle) * beamLength * (0.7 + 0.3 * beamPulse),
          ey + Math.sin(angle) * beamLength * (0.7 + 0.3 * beamPulse)
        );
        ctx.shadowColor = colorSets[i].beam;
        ctx.shadowBlur = 16 * beamPulse;
        ctx.stroke();
        ctx.shadowBlur = 0;
        ctx.globalAlpha = 1;
        ctx.restore();
        // Draw colored electron
        ctx.save();
        ctx.beginPath();
        ctx.arc(ex, ey, 3, 0, Math.PI * 2);
        ctx.fillStyle = colorSets[i].orb;
        ctx.shadowColor = colorSets[i].orb;
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.restore();
      }

      // Colored mouse particles
      if (mouseX > 0 && mouseY > 0) {
        const mouseParticles = 8
        for (let i = 0; i < mouseParticles; i++) {
          const angle = (i / mouseParticles) * Math.PI * 2 + time * 1.5
          const radius = 25 + Math.sin(time * 2 + i * 0.5) * 10
          const x = mouseX + Math.cos(angle) * radius
          const y = mouseY + Math.sin(angle) * radius
          const size = 1.2 + Math.sin(time * 3 + i * 0.8) * 0.4
          const opacity = 0.4 + Math.sin(time * 1.8 + i * 0.6) * 0.2
          const colorIdx = i % colorSets.length
          ctx.fillStyle = colorSets[colorIdx].particle + opacity + ")"
          ctx.beginPath()
          ctx.arc(x, y, size, 0, Math.PI * 2)
          ctx.fill()
          ctx.shadowColor = colorSets[colorIdx].particle + (opacity * 0.5) + ")"
          ctx.shadowBlur = 3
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
        style={{ background: "#0f172a" }}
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
