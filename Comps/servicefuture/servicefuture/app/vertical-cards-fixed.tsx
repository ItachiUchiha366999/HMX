"use client"

import { useRef, useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import AnimatedGlobeLenisFixed from "./components/AnimatedGlobeLenis.fixed"

export default function VerticalCardsFixed() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [showGlobe, setShowGlobe] = useState(false)
  const lenisRef = useRef<any>(null)
  const rafRef = useRef<number>()
  const lastScrollY = useRef(0)
  const scrollProgress = useRef(0)

  // Initialize Lenis
  useEffect(() => {
    const initLenis = async () => {
      const Lenis = (await import('@studio-freight/lenis')).default
      
      lenisRef.current = new Lenis({
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      })

      function raf(time: number) {
        lenisRef.current?.raf(time)
        rafRef.current = requestAnimationFrame(raf)
        
        // Track scroll position
        if (containerRef.current) {
          const scrollY = window.scrollY
          const windowHeight = window.innerHeight
          const docHeight = document.documentElement.scrollHeight - windowHeight
          const progress = scrollY / docHeight
          
          // Show globe after 70% scroll
          if (progress > 0.7 && !showGlobe) {
            setShowGlobe(true)
            // Disable scroll temporarily during transition
            document.body.style.overflow = 'hidden'
            setTimeout(() => {
              document.body.style.overflow = ''
            }, 1000)
          } else if (progress <= 0.7 && showGlobe) {
            setShowGlobe(false)
          }
          
          lastScrollY.current = scrollY
          scrollProgress.current = progress
        }
      }
      
      rafRef.current = requestAnimationFrame(raf)

      return () => {
        if (rafRef.current) {
          cancelAnimationFrame(rafRef.current)
        }
        lenisRef.current?.destroy()
      }
    }

    initLenis()
  }, [showGlobe])

  // Generate placeholder cards
  const cards = Array.from({ length: 7 }, (_, i) => ({
    id: i + 1,
    title: `Service ${i + 1}`,
    description: `Description for service ${i + 1}`,
  }))

  return (
    <div ref={containerRef} className="relative">
      {/* Main Content */}
      <div className={`transition-opacity duration-500 ${showGlobe ? 'opacity-0' : 'opacity-100'}`}>
        {cards.map((card, index) => (
          <div 
            key={card.id} 
            className="h-screen flex items-center justify-center"
            style={{ 
              opacity: showGlobe ? 0 : 1,
              transition: 'opacity 0.5s ease-out'
            }}
          >
            <div className="text-center p-8">
              <h2 className="text-4xl font-bold mb-4">{card.title}</h2>
              <p className="text-xl">{card.description}</p>
              {index === cards.length - 1 && (
                <p className="mt-4 text-gray-400">Scroll down for more</p>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Globe Section */}
      <AnimatePresence>
        {showGlobe && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-[9998]"
          >
            <AnimatedGlobeLenisFixed />
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx global>{`
        html {
          scroll-behavior: smooth;
        }
        
        /* Ensure particle background is behind everything */
        .particle-background {
          z-index: 1 !important;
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
