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

    let mouseX = window.innerWidth / 2
    let mouseY = window.innerHeight / 2

    const updateCursor = () => {
      if (cursor) {
        cursor.style.left = `${mouseX - 10}px`
        cursor.style.top = `${mouseY - 10}px`
      }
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
        className={`fixed w-5 h-5 rounded-full pointer-events-none z-[9999] ${isClicking ? "scale-150" : "scale-100"}`}
        style={{
          background: isClicking
            ? "radial-gradient(circle, #fff 0%, #e5e5e5 40%, #a3a3a3 100%)"
            : "radial-gradient(circle, #f5f5f5 0%, #d4d4d4 60%, rgba(163,163,163,0.3) 100%)",
          boxShadow: isClicking
            ? "0 0 25px #fff, 0 0 50px #fff, 0 0 75px rgba(255,255,255,0.3), inset 0 0 15px rgba(0,0,0,0.1)"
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
            className="absolute inset-2 w-16 h-16 rounded-full border border-gray-300/50"
            style={{
              animation: "beacon-expand 0.8s ease-out forwards",
            }}
          />
        </div>
      ))}
    </>
  )
}