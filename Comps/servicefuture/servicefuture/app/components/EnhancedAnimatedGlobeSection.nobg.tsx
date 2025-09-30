"use client"

import { useLayoutEffect, useRef, useEffect } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SplitText } from "gsap/SplitText"

gsap.registerPlugin(ScrollTrigger, SplitText)

export default function EnhancedAnimatedGlobeSection({ onScrollProgress }: { onScrollProgress?: (progress: number) => void }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const globeRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const animationRef = useRef<gsap.core.Timeline | null>(null)

  useLayoutEffect(() => {
    // ... (keep existing animation code)
  }, [onScrollProgress])

  return (
    <section ref={containerRef} className="relative h-screen w-full overflow-hidden">
      {/* Animated Globe */}
      <div ref={globeRef} className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-30">
        <div className="relative">
          <img 
            src="/globe.png" 
            alt="Globe" 
            className="w-72 h-72 object-contain relative z-10"
            style={{ 
              filter: "drop-shadow(0 0 30px rgba(0, 210, 255, 0.5))"
            }}
          />
          <div className="absolute inset-0 bg-cyan-500/20 rounded-full blur-3xl -z-10" 
            style={{
              width: '140%',
              height: '140%',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              animation: 'pulse 4s ease-in-out infinite'
            }}
          />
        </div>
      </div>

      {/* Content */}
      <div ref={contentRef} className="container mx-auto h-full flex flex-col justify-center px-4 sm:px-8 relative z-40 pt-32 sm:pt-20">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-5xl sm:text-7xl font-bold text-white mb-8 overflow-hidden">
            <div className="animate-text font-mono tracking-tight">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                Welcome to the Future
              </span>
            </div>
          </h2>
          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto animate-text">
            Discover the next generation of digital experiences
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto px-4">
          <div className="space-y-6 p-8">
            <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mb-6"></div>
            <h3 className="text-3xl font-bold text-white animate-text">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                Innovative Solutions
              </span>
            </h3>
            <p className="text-gray-300 text-lg leading-relaxed animate-text">
              We create cutting-edge digital experiences that push boundaries and deliver exceptional results.
            </p>
          </div>
          
          <div className="space-y-6 p-8">
            <div className="w-16 h-1 bg-gradient-to-r from-blue-400 to-cyan-500 mb-6"></div>
            <h3 className="text-3xl font-bold text-white animate-text">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-500">
                Expert Team
              </span>
            </h3>
            <p className="text-gray-300 text-lg leading-relaxed animate-text">
              Our team of experts is dedicated to bringing your vision to life with precision and creativity.
            </p>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes pulse {
          0% { opacity: 0.4; transform: scale(0.95); }
          50% { opacity: 0.8; transform: scale(1.05); }
          100% { opacity: 0.4; transform: scale(0.95); }
        }
        
        .animate-text {
          display: inline-block;
          overflow: hidden;
          line-height: 1.2;
        }
        
        .animate-text .line {
          display: inline-block;
          overflow: hidden;
          line-height: 1.4;
        }
      `}</style>
    </section>
  )
}
