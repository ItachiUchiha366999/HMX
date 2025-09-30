"use client"

import { useEffect, useRef } from 'react'

interface RippleBackgroundProps {
  className?: string
  style?: React.CSSProperties
}

export function RippleBackground({ className = '', style = {} }: RippleBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    // Create rings dynamically
    const rings = 30

    // Clear existing rings
    container.innerHTML = ''

    for (let i = 1; i <= rings; i++) {
      const ring = document.createElement('div')
      ring.className = `ring ring-${i}`
      ring.style.cssText = `
        margin: 0 auto;
        position: absolute;
        text-align: center;
        border: 2px solid white;
        border-radius: 35%;
        animation: ring-animate-${i} 2.5s linear infinite;
        box-shadow: 0 0 5px rgba(255, 255, 255, 0.2);
      `

      // Calculate size and position for each ring
      const boxSize = 600
      const perc = (rings - i) / rings
      const size = boxSize * perc

      // Start with bright white color
      ring.style.borderColor = `rgba(255, 255, 255, ${0.7 + perc * 0.3})`
      ring.style.left = `${(boxSize / 2) - (size / 2)}px`
      ring.style.top = `${(boxSize / 2) - (size / 2)}px`
      ring.style.width = `${size}px`
      ring.style.height = `${size}px`
      ring.style.animationDelay = `${1.25 * (2.5 * perc)}s`

      container.appendChild(ring)
    }

    // Create keyframes dynamically
    const styleSheet = document.createElement('style')
    let keyframesCSS = ''

    for (let i = 1; i <= rings; i++) {
      const perc = (rings - i) / rings
      const alpha = 0.8 + perc * 0.2 // Maximum opacity for visibility
      keyframesCSS += `
        @keyframes ring-animate-${i} {
          0% {
            border-color: rgba(255, 255, 255, ${alpha});
            box-shadow: 0 0 8px rgba(255, 255, 255, ${alpha * 0.3});
            transform: rotate(0deg);
          }
          25% {
            border-color: rgba(255, 255, 255, ${alpha});
            box-shadow: 0 0 10px rgba(255, 255, 255, ${alpha * 0.4});
            transform: rotate(45deg);
          }
          50% {
            border-color: rgba(255, 255, 255, ${alpha});
            box-shadow: 0 0 12px rgba(255, 255, 255, ${alpha * 0.5});
            transform: rotate(90deg);
          }
          75% {
            border-color: rgba(255, 255, 255, ${alpha});
            box-shadow: 0 0 10px rgba(255, 255, 255, ${alpha * 0.4});
            transform: rotate(135deg);
          }
          100% {
            border-color: rgba(255, 255, 255, ${alpha});
            box-shadow: 0 0 8px rgba(255, 255, 255, ${alpha * 0.3});
            transform: rotate(180deg);
          }
        }
      `
    }

    styleSheet.textContent = keyframesCSS
    document.head.appendChild(styleSheet)

    return () => {
      document.head.removeChild(styleSheet)
    }
  }, [])

  return (
    <div
      className={`absolute ${className}`}
      style={{
        width: '600px',
        height: '600px',
        position: 'absolute',
        top: '50%',
        left: '50%',
        marginTop: '-300px',
        marginLeft: '-300px',
        ...style
      }}
    >
      <div ref={containerRef} className="w-full h-full relative" />
    </div>
  )
}