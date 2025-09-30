"use client"

import { useEffect, useRef, useState } from "react"

export function MonochromeBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const trailCanvasRef = useRef<HTMLCanvasElement>(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const mouseRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const canvas = canvasRef.current
    const trailCanvas = trailCanvasRef.current
    if (!canvas || !trailCanvas) return

    const ctx = canvas.getContext("2d")
    const trailCtx = trailCanvas.getContext("2d")
    if (!ctx || !trailCtx) return

    let animationId: number
    let time = 0

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      canvas.width = rect.width
      canvas.height = rect.height
      trailCanvas.width = rect.width
      trailCanvas.height = rect.height
    }

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      mouseRef.current = { x, y }
      setMousePos({ x, y })
    }

    const animate = () => {
      time += 0.008

      // Clear main canvas normally (for clean elements)
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Remove trail effect - clear canvas completely for no trails
      trailCtx.clearRect(0, 0, trailCanvas.width, trailCanvas.height)

      const centerX = canvas.width * 0.5
      const centerY = canvas.height * 0.5

      const mouseX = mouseRef.current.x
      const mouseY = mouseRef.current.y
      const mouseInfluence = 80
      const mouseDistX = (mouseX - centerX) * 0.0001
      const mouseDistY = (mouseY - centerY) * 0.0001

      // Rotating circles with trails
      const circles = [
        { radius: 140, dots: 16, speed: 0.7, opacity: 0.8, size: 3.0 },
        { radius: 240, dots: 28, speed: -0.5, opacity: 0.7, size: 2.5 },
        { radius: 340, dots: 36, speed: 0.3, opacity: 0.6, size: 2.0 },
      ]

      circles.forEach((circle, circleIndex) => {
        for (let i = 0; i < circle.dots; i++) {
          const angle = (i / circle.dots) * Math.PI * 2 + time * circle.speed

          const mouseDistance = Math.sqrt(Math.pow(mouseX - centerX, 2) + Math.pow(mouseY - centerY, 2))
          const mouseEffect = Math.max(0, 1 - mouseDistance / mouseInfluence) * 15

          const x = centerX + Math.cos(angle) * (circle.radius + mouseEffect)
          const y = centerY + Math.sin(angle) * (circle.radius + mouseEffect)

          const pulse = Math.sin(time * 1.2 + i * 0.1 + mouseEffect * 0.05) * 0.2 + 0.9
          const size = circle.size * pulse * (1 + mouseEffect * 0.01)
          const brightness = 255 // Maximum brightness for better visibility
          const opacity = circle.opacity * pulse

          trailCtx.fillStyle = `rgba(${brightness}, ${brightness}, ${brightness}, ${opacity})`

          // Add strong glow effect for all circles
          trailCtx.shadowColor = `rgba(255, 255, 255, ${opacity * 0.8})`
          trailCtx.shadowBlur = 15
          trailCtx.beginPath()
          trailCtx.arc(x, y, size, 0, Math.PI * 2)
          trailCtx.fill()

          // Additional glow for mouse interaction
          if (mouseEffect > 3) {
            trailCtx.shadowColor = `rgba(255, 255, 255, ${opacity})`
            trailCtx.shadowBlur = mouseEffect * 1.5
            trailCtx.beginPath()
            trailCtx.arc(x, y, size * 0.7, 0, Math.PI * 2)
            trailCtx.fill()
          }

          trailCtx.shadowBlur = 0
        }
      })

      // Center glow
      const pulse = Math.sin(time * 1.3) * 0.12 + 0.65;
      const baseRadius = 9;
      const radius = baseRadius * pulse;
      ctx.save();
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
      ctx.shadowColor = 'rgba(255,255,255,1.0)';
      ctx.shadowBlur = 20 * pulse;
      ctx.globalAlpha = 1.0;
      ctx.fillStyle = 'white';
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;
      ctx.restore();

      // Draw orbiting electrons (dots) - synced, always 120 degrees apart
      const electronCount = 3;
      const orbitRadius = 24;
      const baseAngle = 0; // Static angle - no rotation
      // Beam animation parameters
      const beamLength = 48;
      const beamWidth = 5;
      const beamPulse = (Math.sin(time * 1.2) + 1) / 2;
      
      // Calculate distance from mouse to center for beam opacity
      const mouseDistanceFromCenter = Math.sqrt(Math.pow(mouseX - centerX, 2) + Math.pow(mouseY - centerY, 2));
      const centerProximity = Math.max(0, 1 - mouseDistanceFromCenter / 50); // Full opacity within 50px of center
      for (let i = 0; i < electronCount; i++) {
        const angle = baseAngle + (i * (Math.PI * 2)) / electronCount;
        const ex = centerX + Math.cos(angle) * orbitRadius;
        const ey = centerY + Math.sin(angle) * orbitRadius;

        // Draw beam of light
        ctx.save();
        const baseBeamOpacity = 0.6 + 0.3 * beamPulse; // Higher base opacity
        const beamOpacity = baseBeamOpacity + centerProximity * (1 - baseBeamOpacity); // Full opacity when at center
        ctx.globalAlpha = beamOpacity;
        const grad = ctx.createLinearGradient(
          ex,
          ey,
          ex + Math.cos(angle) * beamLength,
          ey + Math.sin(angle) * beamLength
        );
        const gradientOpacity = 1.0; // Maximum gradient opacity
        grad.addColorStop(0, `rgba(255,255,255,${gradientOpacity})`);
        grad.addColorStop(0.5, `rgba(255,255,255,${gradientOpacity * 0.6})`);
        grad.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.strokeStyle = grad;
        ctx.lineWidth = beamWidth * (0.7 + 0.3 * beamPulse);
        ctx.beginPath();
        ctx.moveTo(ex, ey);
        ctx.lineTo(
          ex + Math.cos(angle) * beamLength * (0.7 + 0.3 * beamPulse),
          ey + Math.sin(angle) * beamLength * (0.7 + 0.3 * beamPulse)
        );
        const shadowOpacity = 0.7 + centerProximity * 0.3; // Even brighter shadow
        ctx.shadowColor = `rgba(255,255,255,${shadowOpacity})`;
        ctx.shadowBlur = (12 + centerProximity * 18) * beamPulse; // Even stronger glow
        ctx.stroke();
        ctx.shadowBlur = 0;
        ctx.globalAlpha = 1;
        ctx.restore();

        // Draw electron
        ctx.save();
        ctx.beginPath();
        ctx.arc(ex, ey, 3, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,255,255,1.0)'; // Maximum electron opacity
        ctx.shadowColor = 'rgba(255,255,255,1.0)';
        ctx.shadowBlur = 12; // Strong glow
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
          ctx.fillStyle = `rgba(${Math.min(255, brightness * 3)}, ${Math.min(255, brightness * 3)}, ${Math.min(255, brightness * 3)}, ${opacity})`
          ctx.beginPath()
          ctx.arc(x, y, size, 0, Math.PI * 2)
          ctx.fill()
          ctx.shadowColor = `rgba(${Math.min(255, brightness * 3)}, ${Math.min(255, brightness * 3)}, ${Math.min(255, brightness * 3)}, ${opacity * 0.6})`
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
    canvas.addEventListener("mousemove", handleMouseMove)

    return () => {
      window.removeEventListener("resize", resize)
      canvas.removeEventListener("mousemove", handleMouseMove)
      cancelAnimationFrame(animationId)
    }
  }, [])

  return (
    <>
      {/* Trail canvas for rotating circle dots (behind main canvas) */}
      <canvas
        ref={trailCanvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ background: "transparent", zIndex: -1 }}
      />
      {/* Main canvas for clean elements (center glow, electrons, mouse particles) */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full z-0"
        style={{ background: "transparent" }}
      />
      {/* Center circle trigger overlay */}
      <div
        style={{
          position: 'absolute',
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
        aria-label=""
        title=""
        tabIndex={0}
        onClick={() => typeof window !== 'undefined' && (window as any).onCenterCircleClick && (window as any).onCenterCircleClick()}
        onKeyDown={e => {
          if (e.key === 'Enter' || e.key === ' ') {
            typeof window !== 'undefined' && (window as any).onCenterCircleClick && (window as any).onCenterCircleClick();
          }
        }}
      />
    </>
  )
}