"use client"

import { useLayoutEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SplitText } from "gsap/SplitText"

gsap.registerPlugin(ScrollTrigger, SplitText)

export default function AnimatedGlobeSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const globeRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    if (!containerRef.current || !globeRef.current) return

    // Create a timeline for the scroll animations
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top center",
        end: "+=200%",
        scrub: 1,
        pin: true,
        anticipatePin: 1,
      },
    })

    // Globe jump and glow animation
    tl.to(globeRef.current, {
      y: -200,
      scale: 1.4,
      filter: "drop-shadow(0 0 60px rgba(0, 255, 255, 0.8))",
      duration: 1,
      ease: "power2.out",
    }, "start")
    .to(globeRef.current, {
      y: 300,
      scale: 1.2,
      duration: 2,
      ease: "power2.inOut",
    }, "start+=0.5")
    .to(globeRef.current, {
      y: 100,
      scale: 1,
      duration: 1,
      ease: "power2.out",
    }, "start+=1.5")

    // Text animation
    const textElements = containerRef.current.querySelectorAll(".animate-text")
    textElements.forEach((el) => {
      const split = new SplitText(el as HTMLElement, { type: "lines,chars" })
      gsap.set(split.chars, { y: 50, opacity: 0 })
      
      tl.to(split.chars, {
        y: 0,
        opacity: 1,
        stagger: 0.02,
        duration: 0.5,
        ease: "back.out(1)",
      }, "start+=1.5")
    })

    return () => {
      tl.kill()
    }
  }, [])

  return (
    <section ref={containerRef} className="relative h-screen w-full bg-gradient-to-b from-black to-gray-900 overflow-hidden">
      {/* Animated Globe */}
      <div ref={globeRef} className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
        <img 
          src="/globe.png" 
          alt="Globe" 
          className="w-64 h-64 object-contain"
          style={{ 
            filter: "drop-shadow(0 0 30px rgba(0, 210, 255, 0.5))",
            transition: "filter 0.3s ease-out"
          }}
        />
      </div>
      
      {/* Content */}
      <div className="container mx-auto h-full flex flex-col justify-center px-8 relative z-20 pt-20">
        <h2 className="text-6xl font-bold text-white mb-12 overflow-hidden">
          <div className="animate-text">Welcome to the Future</div>
        </h2>
        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <h3 className="text-3xl font-semibold text-cyan-400 animate-text">Innovative Solutions</h3>
            <p className="text-gray-300 text-lg leading-relaxed animate-text">
              We create cutting-edge digital experiences that push boundaries and deliver exceptional results.
            </p>
          </div>
          <div className="space-y-6">
            <h3 className="text-3xl font-semibold text-cyan-400 animate-text">Expert Team</h3>
            <p className="text-gray-300 text-lg leading-relaxed animate-text">
              Our team of experts is dedicated to bringing your vision to life with precision and creativity.
            </p>
          </div>
        </div>
      </div>
      
      {/* Foggy background effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/50 to-black/80 z-0" />
      
      <style jsx global>{`
        .animate-text {
          display: inline-block;
          overflow: hidden;
        }
        .animate-text .line {
          display: inline-block;
          overflow: hidden;
        }
      `}</style>
    </section>
  )
}
