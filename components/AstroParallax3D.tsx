"use client"

import React from 'react'

interface AstroParallax3DProps {
  className?: string
}

export function AstroParallax3D({
  className = ""
}: AstroParallax3DProps) {

  return (
    <div className={`relative ${className}`}>
      {/* Background Layer - ASTROBG */}
      <div className="absolute inset-0">
        <img
          src="/images/ASTROBG.png"
          alt="Astronaut Background"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Foreground Layer - Astronaut */}
      <div className="relative z-10">
        <img
          src="/images/astro.png"
          alt="Astronaut"
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  )
}