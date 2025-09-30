"use client"

import { useEffect, useRef, useState, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { gsap } from "gsap"
import { X } from "lucide-react"
import EnhancedAnimatedGlobeSection from "./components/EnhancedAnimatedGlobeSection.nobg"

interface ServiceCard {
  id: number
  title: string
  subtitle: string
  description: string
  category: string
  year: string
  client: string
  services: string[]
  techStack: string[]
}

export default function VerticalCards() {
  const [activeCard, setActiveCard] = useState(0)
  const [showGlobeSection, setShowGlobeSection] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const scrollTimeoutRef = useRef<NodeJS.Timeout>()

  // Handle scroll events
  const handleWheel = useCallback((e: WheelEvent) => {
    e.preventDefault()
    
    if (!containerRef.current) return
    
    const normalizedDelta = Math.sign(e.deltaY) * Math.min(Math.abs(e.deltaY), 100)
    const scrollAmount = normalizedDelta * 2
    
    containerRef.current.scrollBy({
      top: scrollAmount,
      behavior: 'smooth'
    })
    
    // Show globe section after scrolling past 70% of the container
    const scrollPosition = containerRef.current.scrollTop + containerRef.current.clientHeight
    const scrollHeight = containerRef.current.scrollHeight
    
    if (scrollPosition / scrollHeight > 0.7) {
      setShowGlobeSection(true)
    } else {
      setShowGlobeSection(false)
    }
    
    if (scrollTimeoutRef.current) {
      clearTimeout(scrollTimeoutRef.current)
    }
    
    scrollTimeoutRef.current = setTimeout(() => {
      if (containerRef.current) {
        const currentScroll = containerRef.current.scrollTop + containerRef.current.clientHeight
        if (currentScroll / containerRef.current.scrollHeight <= 0.7) {
          setShowGlobeSection(false)
        }
      }
    }, 1000)
  }, [])

  // Add scroll event listener
  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    
    container.addEventListener('wheel', handleWheel, { passive: false })
    
    return () => {
      container.removeEventListener('wheel', handleWheel)
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current)
      }
    }
  }, [handleWheel])

  return (
    <div ref={containerRef} className="h-screen w-full overflow-y-auto">
      {/* Your carousel content */}
      <div className="h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Your Content Here</h1>
          <p className="text-xl">Scroll down to see the globe animation</p>
        </div>
      </div>
      
      {/* Add more sections as needed */}
      {[...Array(6)].map((_, i) => (
        <div key={i} className="h-screen flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">Card {i + 2}</h2>
            <p>Scroll down to continue</p>
          </div>
        </div>
      ))}
      
      {/* Globe Section */}
      {showGlobeSection && (
        <div className="h-screen">
          <EnhancedAnimatedGlobeSection />
        </div>
      )}
      
      <style jsx global>{`
        html, body, #__next {
          height: 100%;
          margin: 0;
          padding: 0;
          overflow: hidden;
        }
        
        /* Custom scrollbar */
        ::-webkit-scrollbar {
          width: 8px;
        }
        
        ::-webkit-scrollbar-track {
          background: rgba(0, 0, 0, 0.1);
        }
        
        ::-webkit-scrollbar-thumb {
          background: rgba(0, 180, 216, 0.6);
          border-radius: 4px;
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: rgba(0, 150, 199, 0.8);
        }
      `}</style>
    </div>
  )
}
