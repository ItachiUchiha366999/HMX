"use client"

import { useEffect, useRef, useState } from "react"

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const trailRef = useRef<HTMLDivElement>(null)
  const beaconRef = useRef<HTMLDivElement>(null)
  const [isClicking, setIsClicking] = useState(false)

  useEffect(() => {
    const cursor = cursorRef.current
    const trail = trailRef.current
    const beacon = beaconRef.current
    if (!cursor || !trail || !beacon) return

    let mouseX = 0
    let mouseY = 0
    let cursorX = 0
    let cursorY = 0
    let trailX = 0
    let trailY = 0

    const updateCursor = () => {
      // Smooth easing for feather-like movement
      cursorX += (mouseX - cursorX) * 0.15
      cursorY += (mouseY - cursorY) * 0.15
      trailX += (mouseX - trailX) * 0.08
      trailY += (mouseY - trailY) * 0.08

      cursor.style.transform = `translate(${cursorX - 10}px, ${cursorY - 10}px)`
      trail.style.transform = `translate(${trailX - 20}px, ${trailY - 20}px)`
      beacon.style.transform = `translate(${mouseX - 30}px, ${mouseY - 30}px)`

      requestAnimationFrame(updateCursor)
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
    }

    const handleMouseDown = () => {
      setIsClicking(true)
      beacon.style.animation = "beacon-pulse 0.6s ease-out"
      setTimeout(() => {
        beacon.style.animation = ""
        setIsClicking(false)
      }, 600)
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
      {/* Beacon effect for clicks */}
      <div
        ref={beaconRef}
        className={`fixed w-15 h-15 rounded-full pointer-events-none ${isClicking ? "opacity-100" : "opacity-0"}`}
        style={{
          background: "radial-gradient(circle, rgba(0,255,255,0.8) 0%, rgba(0,255,255,0.3) 50%, transparent 100%)",
          zIndex: 9998,
          transition: "opacity 0.1s ease",
        }}
      />

      {/* Trail */}
      <div
        ref={trailRef}
        className="fixed w-12 h-12 bg-cyan-400/15 rounded-full pointer-events-none mix-blend-screen"
        style={{
          backdropFilter: "blur(15px)",
          zIndex: 9999,
          transition: "all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
        }}
      />

      {/* Main cursor */}
      <div
        ref={cursorRef}
        className="fixed w-6 h-6 bg-cyan-400/80 rounded-full pointer-events-none mix-blend-screen"
        style={{
          zIndex: 9999,
          boxShadow: "0 0 20px rgba(0,255,255,0.5)",
          transition: "all 0.2s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
        }}
      />
    </>
  )
}
