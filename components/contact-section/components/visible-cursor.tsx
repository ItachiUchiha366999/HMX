"use client"

import { useEffect, useRef, useState } from "react"

export function VisibleCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const [isClicking, setIsClicking] = useState(false)

  useEffect(() => {
    const cursor = cursorRef.current
    if (!cursor) return

    let mouseX = 0
    let mouseY = 0
    let cursorX = 0
    let cursorY = 0

    const updateCursor = () => {
      // Smooth easing for natural movement
      cursorX += (mouseX - cursorX) * 0.15
      cursorY += (mouseY - cursorY) * 0.15

      cursor.style.transform = `translate(${cursorX - 12}px, ${cursorY - 12}px)`
      requestAnimationFrame(updateCursor)
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
    }

    const handleMouseDown = () => {
      setIsClicking(true)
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
    <div
      ref={cursorRef}
      className={`fixed w-6 h-6 rounded-full pointer-events-none mix-blend-difference transition-all duration-200 ${
        isClicking
          ? "bg-white scale-75 shadow-lg shadow-cyan-400/50"
          : "bg-cyan-400 scale-100 shadow-md shadow-cyan-400/30"
      }`}
      style={{
        zIndex: 9999,
        boxShadow: isClicking
          ? "0 0 20px rgba(255,255,255,0.8), 0 0 40px rgba(0,255,255,0.4)"
          : "0 0 15px rgba(0,255,255,0.6)",
      }}
    />
  )
}
