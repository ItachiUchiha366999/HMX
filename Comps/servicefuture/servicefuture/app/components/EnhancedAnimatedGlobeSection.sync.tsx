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
    if (!containerRef.current || !globeRef.current) return

    // Create a timeline for the scroll animations
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top center",
        end: "+=300%",
        scrub: 0.5,
        pin: true,
        anticipatePin: 1,
        onUpdate: (self) => {
          // Update parent about scroll progress (0 to 1)
          onScrollProgress?.(self.progress)
        },
      },
      defaults: { ease: "power2.inOut" }
    })

    // Initial state
    gsap.set(globeRef.current, { 
      y: 0,
      rotation: 0,
      scale: 1,
      opacity: 1
    })

    // Globe animation sequence
    tl.to(globeRef.current, {
      y: -200,
      scale: 1.4,
      duration: 0.5,
      ease: "power2.out"
    }, 0)
    .to(globeRef.current, {
      y: 200,
      scale: 1.2,
      rotate: 360,
      duration: 1,
      ease: "power2.inOut"
    }, 0.2)
    .to(globeRef.current, {
      y: 0,
      scale: 1,
      duration: 0.5,
      ease: "power2.out"
    }, 0.8)

    // Content animation
    const textElements = containerRef.current.querySelectorAll(".animate-text")
    textElements.forEach((el, i) => {
      const split = new SplitText(el as HTMLElement, { 
        type: "lines,words,chars",
        linesClass: "line"
      })
      
      gsap.set(split.chars, { 
        y: 50,
        opacity: 0,
        rotationX: 90,
        transformOrigin: "0% 50% -50%"
      })
      
      tl.to(split.chars, {
        y: 0,
        opacity: 1,
        rotationX: 0,
        stagger: {
          amount: 0.6,
          from: i % 2 === 0 ? "start" : "end"
        },
        duration: 0.8,
        ease: "back.out(2)",
      }, 0.8)
    })

    // Store the timeline for cleanup
    animationRef.current = tl

    return () => {
      tl.kill()
      ScrollTrigger.getAll().forEach(st => st.kill())
    }
  }, [onScrollProgress])

  return (
    <section ref={containerRef} className="relative h-screen w-full bg-gradient-to-b from-black via-gray-900 to-black overflow-hidden">
      {/* Animated Globe */}
      <div ref={globeRef} className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-30">
        <div className="relative">
          <img 
            src="/globe.png" 
            alt="Globe" 
            className="w-72 h-72 object-contain relative z-10"
            style={{ 
              filter: "drop-shadow(0 0 30px rgba(0, 210, 255, 0.5))",
              transition: "all 0.5s ease-out"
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
          <div className="space-y-6 backdrop-blur-sm bg-black/20 p-8 rounded-2xl border border-white/5 hover:border-cyan-500/30 transition-all duration-300">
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
          
          <div className="space-y-6 backdrop-blur-sm bg-black/20 p-8 rounded-2xl border border-white/5 hover:border-cyan-500/30 transition-all duration-300">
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
        
        /* Smooth scroll behavior */
        html {
          scroll-behavior: smooth;
          scroll-snap-type: y mandatory;
        }
        
        /* Custom scrollbar */
        ::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }
        
        ::-webkit-scrollbar-track {
          background: rgba(0, 0, 0, 0.2);
        }
        
        ::-webkit-scrollbar-thumb {
          background: linear-gradient(45deg, #00b4d8, #0077b6);
          border-radius: 4px;
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(45deg, #0096c7, #023e8a);
        }
      `}</style>
    </section>
  )
}
