"use client"

import { useEffect, useRef, useState } from "react"

interface ClickEffect {
  x: number
  y: number
  id: number
  timestamp: number
}

export function MonochromeCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const [clickEffects, setClickEffects] = useState<ClickEffect[]>([])
  const [isClicking, setIsClicking] = useState(false)

  useEffect(() => {
    const cursor = cursorRef.current
    if (!cursor) return

    let mouseX = 0
    let mouseY = 0

    const updateCursor = () => {
      cursor.style.transform = `translate3d(${mouseX - 10}px, ${mouseY - 10}px, 0)`
      requestAnimationFrame(updateCursor)
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
    }

    const handleMouseDown = (e: MouseEvent) => {
      setIsClicking(true)

      const newEffect: ClickEffect = {
        x: e.clientX,
        y: e.clientY,
        id: Date.now(),
        timestamp: Date.now(),
      }

      setClickEffects((prev) => [...prev, newEffect])

      setTimeout(() => {
        setClickEffects((prev) => prev.filter((effect) => effect.id !== newEffect.id))
      }, 1000)
    }

    const handleMouseUp = () => {
      setIsClicking(false)
    }

    document.addEventListener("mousemove", handleMouseMove)
    document.addEventListener("mousedown", handleMouseDown)
    document.addEventListener("mouseup", handleMouseUp)

    updateCursor()

    return () => {
      document.removeEventListener("mousemove", handleMouseMove)
      document.removeEventListener("mousedown", handleMouseDown)
      document.removeEventListener("mouseup", handleMouseUp)
    }
  }, [])

  return (
    <>
      <div
        ref={cursorRef}
        className={`fixed w-5 h-5 rounded-full pointer-events-none z-[99999] ${isClicking ? "scale-150" : "scale-100"}`}
        style={{
          background: isClicking
            ? "radial-gradient(circle, #ffffff 0%, #e5e5e5 40%, #a3a3a3 100%)"
            : "radial-gradient(circle, #f5f5f5 0%, #d4d4d4 60%, rgba(163,163,163,0.3) 100%)",
          boxShadow: isClicking
            ? "0 0 25px #ffffff, 0 0 50px #ffffff, 0 0 75px rgba(255,255,255,0.3), inset 0 0 15px rgba(0,0,0,0.1)"
            : "0 0 15px #f5f5f5, 0 0 30px rgba(245,245,245,0.4), 0 0 45px rgba(245,245,245,0.2)",
          border: isClicking ? "2px solid rgba(255,255,255,0.9)" : "1px solid rgba(245,245,245,0.6)",
          transition: "transform 0.1s ease-out, background 0.1s ease-out, box-shadow 0.1s ease-out",
          willChange: "transform",
        }}
      />

      {clickEffects.map((effect) => (
        <div
          key={effect.id}
          className="fixed pointer-events-none z-[9998]"
          style={{
            left: effect.x - 40,
            top: effect.y - 40,
          }}
        >
          <div
            className="absolute inset-0 w-20 h-20 rounded-full border-2 border-white/60"
            style={{
              background: "conic-gradient(from 0deg, transparent, #ffffff, transparent, #e5e5e5, transparent)",
              animation: "beacon-spin 1s ease-out forwards",
            }}
          />
          <div
            className="absolute inset-2 w-16 h-16 rounded-full border border-gray-300/50"
            style={{
              animation: "beacon-expand 0.8s ease-out forwards",
            }}
          />
          <div
            className="absolute inset-6 w-8 h-8 rounded-full"
            style={{
              background: "radial-gradient(circle, #ffffff 0%, #e5e5e5 50%, transparent 100%)",
              animation: "beacon-core 0.6s ease-out forwards",
            }}
          />
          {Array.from({ length: 8 }, (_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-white"
              style={{
                left: "50%",
                top: "50%",
                transform: `rotate(${i * 45}deg) translateY(-25px)`,
                animation: `energy-burst 0.8s ease-out ${i * 0.05}s forwards`,
                boxShadow: "0 0 6px #ffffff",
              }}
            />
          ))}
        </div>
      ))}
    </>
  )
}
