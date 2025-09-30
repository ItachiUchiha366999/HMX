"use client"

import { useRef, useEffect, useCallback } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
gsap.registerPlugin(ScrollTrigger)

export default function AnimatedGlobeLenisFixed() {
  const containerRef = useRef<HTMLDivElement>(null)
  const globeRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const lenisRef = useRef<any>(null)
  const rafRef = useRef<number>()
  const isAnimating = useRef(false)
  const scrollProgress = useRef(0)
  const lastScrollY = useRef(0)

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
  }, [])

  // Setup scroll animations
  useEffect(() => {
    if (!containerRef.current || !globeRef.current) return

    const ctx = gsap.context(() => {
      // Initial state
      gsap.set(globeRef.current, {
        scale: 0.8,
        opacity: 0,
        y: 100,
        rotate: 0,
      })

      // Create scroll trigger for the globe section
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=500%",
          scrub: 0.5,
          pin: true,
          onUpdate: (self) => {
            scrollProgress.current = self.progress
            updateGlobeAnimation(self.progress)
          },
          onLeaveBack: () => {
            isAnimating.current = false
          },
          onEnter: () => {
            isAnimating.current = true
          },
          onLeave: () => {
            isAnimating.current = false
          }
        },
      })

      // Globe entry animation
      tl.to(globeRef.current, {
        opacity: 1,
        y: 0,
        scale: 1.2,
        duration: 1,
        ease: "power2.out"
      }, 0)

      // Continuous rotation
      tl.to(globeRef.current, {
        rotate: 360,
        duration: 20,
        repeat: -1,
        ease: "none"
      }, 0)

      // Glow effect
      const glowTl = gsap.timeline({ repeat: -1, yoyo: true })
      glowTl.to(globeRef.current?.querySelector('.glow'), {
        opacity: 0.8,
        scale: 1.1,
        duration: 2,
        ease: "sine.inOut"
      })
      .to(globeRef.current?.querySelector('.glow'), {
        opacity: 0.5,
        scale: 0.9,
        duration: 2,
        ease: "sine.inOut"
      })

      // Content animation
      if (contentRef.current) {
        const content = contentRef.current.querySelectorAll('.content-item')
        gsap.from(content, {
          y: 50,
          opacity: 0,
          stagger: 0.1,
          duration: 0.8,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top center",
            toggleActions: "play none none reverse"
          }
        })
      }
    }, containerRef)

    return () => ctx.revert()
  }, [])

  // Update globe animation based on scroll progress
  const updateGlobeAnimation = useCallback((progress: number) => {
    if (!globeRef.current) return
    
    const globe = globeRef.current
    const scrollDelta = progress - scrollProgress.current
    
    // Only animate on scroll down
    if (scrollDelta > 0) {
      // Scale up and move up slightly on scroll down
      gsap.to(globe, {
        scale: 1.2 + (progress * 0.3),
        y: -100 * progress,
        duration: 0.5,
        ease: "power2.out"
      })
    }
    
    // Fade out on last 20% of scroll
    if (progress > 0.8) {
      const fadeProgress = (progress - 0.8) * 5 // Normalize to 0-1 range for last 20%
      gsap.to(globe, {
        opacity: 1 - fadeProgress,
        scale: 1.2 - (fadeProgress * 0.4),
        duration: 0.5
      })
    }
    
    lastScrollY.current = progress
  }, [])

  return (
    <div ref={containerRef} className="fixed inset-0 z-[9999] h-screen w-full overflow-hidden">
      {/* Globe Container */}
      <div ref={globeRef} className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-[10000]">
        <div className="relative">
          {/* Globe Image */}
          <img 
            src="/globe.png" 
            alt="Globe" 
            className="w-72 h-72 object-contain relative z-10"
          />
          {/* Glow Effect */}
          <div className="glow absolute inset-0 bg-cyan-500/20 rounded-full blur-3xl -z-10" 
            style={{
              width: '140%',
              height: '140%',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
            }}
          />
        </div>
      </div>

      {/* Content */}
      <div ref={contentRef} className="container mx-auto h-full flex flex-col justify-center px-4 sm:px-8 relative z-[10001]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="content-item text-5xl sm:text-7xl font-bold text-white mb-8">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              Welcome to the Future
            </span>
          </h2>
          <p className="content-item text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
            Discover the next generation of digital experiences
          </p>
        </div>
      </div>
    </div>
  )
}
