"use client"

import { useRef, useEffect, useState } from "react"
import { useInView } from "framer-motion"
import Navbar from "@/components/Navbar"
import HeroSection from "@/components/HeroSection"
// import Image2Section from "@/components/Image2Section"
// import AboutSection from "@/components/AboutSection"
import ServicesSection from "@/components/ServicesSection"
import MonochromeContactSection from "@/components/contact-section/monochrome-contact-section"
// import PreFooterSection from "@/components/PreFooterSection"
// import FooterSection from "@/components/FooterSection"
import { TextGenerateEffect } from "@/components/TextGenerateEffect"

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null)
  const footerRef = useRef<HTMLDivElement>(null)
  const isHeroOutOfView = useInView(heroRef, { margin: "0px 0px -100% 0px", amount: 0 })
  const [scrollLocked, setScrollLocked] = useState(false)
  const [hasAnimated, setHasAnimated] = useState(false)

  useEffect(() => {
    if (isHeroOutOfView) {
      setScrollLocked(true)
    }
  }, [isHeroOutOfView])

  useEffect(() => {
    if (scrollLocked) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    }
  }, [scrollLocked])

  return (
    <>
      <Navbar heroRef={heroRef} footerRef={footerRef} />
      <main>
        <div ref={heroRef}>
          <HeroSection />
        </div>

        <div className="min-h-[10vh] w-full"></div>
        <div className="min-h-[80px] max-w-3xl mx-auto text-left">
          <TextGenerateEffect
            words={`Hanumatrix is a new-age hybrid agency born at the intersection of technology, tradition, community, and creativity. We empower startups, creators, and enterprises with tailored solutions that scale, evolve, and inspire.`}
            className=""
            inView={hasAnimated || isHeroOutOfView}
            hasAnimated={hasAnimated}
            onCompleteScrollLock={() => {
              setScrollLocked(false);
              setHasAnimated(true);
            }}
          />
        </div>

        <ServicesSection />
        <MonochromeContactSection />
      </main>
    </>
  )
}
