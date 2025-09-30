"use client"

import { useEffect, useRef, useState, useCallback, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { gsap } from "gsap"
import { X } from "lucide-react"
import HexagonHUD from "./components/HexagonHUD"
import { TechStackHUD } from "./components/TechStackHUD"
import EnhancedAnimatedGlobeSection from "./components/EnhancedAnimatedGlobeSection.sync"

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

// ... (keep your existing services array and other components)

export default function VerticalCards() {
  // ... (keep your existing state and refs)
  
  const [showGlobeSection, setShowGlobeSection] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)
  const scrollTimeoutRef = useRef<NodeJS.Timeout>()

  // Handle scroll events for the carousel
  const handleWheel = useCallback((e: WheelEvent) => {
    e.preventDefault()
    
    if (!containerRef.current) return
    
    // Normalize scroll speed
    const normalizedDelta = Math.sign(e.deltaY) * Math.min(Math.abs(e.deltaY), 100)
    const scrollAmount = normalizedDelta * 2 // Adjust this value to control scroll speed
    
    containerRef.current.scrollBy({
      top: scrollAmount,
      behavior: 'smooth'
    })
    
    // Show globe section after 7th card
    const scrollPosition = containerRef.current.scrollTop + containerRef.current.clientHeight
    const scrollHeight = containerRef.current.scrollHeight
    
    if (scrollPosition / scrollHeight > 0.7) {
      setShowGlobeSection(true)
    }
    
    // Clear any existing timeout
    if (scrollTimeoutRef.current) {
      clearTimeout(scrollTimeoutRef.current)
    }
    
    // Set a timeout to hide the globe section if user scrolls back up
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

  // Handle scroll progress for the globe section
  const handleGlobeScroll = useCallback((progress: number) => {
    setScrollProgress(progress)
  }, [])

  // ... (keep your existing JSX, but wrap it in a container with ref)
  
  return (
    <div ref={containerRef} className="h-screen w-full overflow-y-auto snap-y snap-mandatory">
      {/* Your existing carousel content */}
      <div className="h-screen snap-start">
        {/* Your carousel content */}
      </div>
      
      {/* Globe Section */}
      {showGlobeSection && (
        <div className="h-screen snap-start">
          <EnhancedAnimatedGlobeSection onScrollProgress={handleGlobeScroll} />
        </div>
      )}
      
      <style jsx global>{`
        /* Ensure smooth scrolling for the entire page */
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
          background: rgba(0, 0, 0, 0.2);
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
