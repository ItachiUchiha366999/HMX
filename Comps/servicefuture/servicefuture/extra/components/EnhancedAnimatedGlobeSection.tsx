"use client"

import { useLayoutEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SplitText } from "gsap/SplitText"

gsap.registerPlugin(ScrollTrigger, SplitText)

export default function EnhancedAnimatedGlobeSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const globeRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    if (!containerRef.current || !globeRef.current) return

    // Create a timeline for the scroll animations with smoother scrub
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top center",
        end: "+=250%",
        scrub: 0.5,
        pin: true,
        anticipatePin: 1,
        markers: true, // For debugging, can be removed in production
      },
      defaults: { ease: "power2.inOut" }
    })

    // Initial state
    gsap.set(globeRef.current, { 
      y: -1000,
      rotation: 0,
      scale: 0.8,
      opacity: 0
    })

    // Globe entry animation - falls from top
    tl.to(globeRef.current, {
      y: 0,
      scale: 1.4,
      opacity: 1,
      duration: 2,
      ease: "bounce.out",
    }, "start")
    
    // Glow pulse effect
    const glowTl = gsap.timeline({ repeat: -1, yoyo: true })
    glowTl.to(globeRef.current.querySelector('img'), {
      filter: "drop-shadow(0 0 80px rgba(0, 255, 255, 0.8))",
      duration: 1.5,
      ease: "sine.inOut"
    })
    .to(globeRef.current.querySelector('img'), {
      filter: "drop-shadow(0 0 40px rgba(0, 200, 255, 0.6))",
      duration: 1.5,
      ease: "sine.inOut"
    })

    // Globe rotation and scale
    tl.to(globeRef.current, {
      y: 200,
      scale: 1.2,
      rotate: 360,
      duration: 3,
      ease: "power2.inOut",
    }, "start+=0.5")

    // Enhanced text animation
    const textElements = containerRef.current.querySelectorAll(".animate-text")
    textElements.forEach((el, i) => {
      const split = new SplitText(el as HTMLElement, { 
        type: "lines,words,chars",
        linesClass: "line"
      })
      
      // Initial state
      gsap.set(split.chars, { 
        y: 80,
        opacity: 0,
        rotationX: 90,
        transformOrigin: "0% 50% -50%"
      })
      
      // Staggered animation with delay based on element index
      tl.to(split.chars, {
        y: 0,
        opacity: 1,
        rotationX: 0,
        stagger: {
          amount: 0.6,
          from: i % 2 === 0 ? "start" : "end"
        },
        duration: 1,
        ease: "back.out(2)",
      }, "start+=1.2")
      
      // Add subtle hover effect
      el.addEventListener('mouseenter', () => {
        gsap.to(split.chars, {
          y: -5,
          duration: 0.3,
          stagger: 0.02,
          ease: "power2.out"
        })
      })
      
      el.addEventListener('mouseleave', () => {
        gsap.to(split.chars, {
          y: 0,
          duration: 0.3,
          stagger: 0.01,
          ease: "power2.out"
        })
      })
    })

    return () => {
      tl.kill()
      glowTl.kill()
    }
  }, [])

  return (
    <section ref={containerRef} className="relative h-screen w-full bg-gradient-to-b from-black via-gray-900 to-black overflow-hidden">
      {/* Animated Globe with enhanced glow */}
      <div ref={globeRef} className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
        <div className="relative">
          {/* Main globe image */}
          <img 
            src="/globe.png" 
            alt="Globe" 
            className="w-72 h-72 object-contain relative z-10"
            style={{ 
              filter: "drop-shadow(0 0 30px rgba(0, 210, 255, 0.5))",
              transition: "all 0.5s ease-out"
            }}
          />
          
          {/* Glow effect */}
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

      {/* Enhanced Content with better typography */}
      <div className="container mx-auto h-full flex flex-col justify-center px-4 sm:px-8 relative z-20 pt-32 sm:pt-20">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-5xl sm:text-7xl font-bold text-white mb-8 overflow-hidden">
            <div className="animate-text font-mono tracking-tight">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                Welcome to the Future
              </span>
            </div>
          </h2>
          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto animate-text">
            Discover the next generation of digital experiences that will transform your business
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
              We create cutting-edge digital experiences that push boundaries and deliver exceptional results for forward-thinking businesses.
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
              Our team of experts is dedicated to bringing your vision to life with precision, creativity, and technical excellence.
            </p>
          </div>
        </div>
      </div>
      
      {/* Foggy background effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/50 to-black/80 z-0" />
      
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
