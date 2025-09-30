"use client"

import { useRef } from "react"
import Navbar from "@/components/Navbar"
import HeroSection from "@/components/HeroSection"
import ServicesCarousel from "@/components/ServicesCarousel"
import KPRStyleTeamSection from "@/components/KPRStyleTeamSection"
import MonochromeContactSection from "@/components/MonochromeContactSection"
import ScrollVelocity from "@/components/ScrollVelocity"
import StarfieldBackground from "@/components/StarfieldBackground"

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null)

  return (
    <>
      <StarfieldBackground />
      <Navbar heroRef={heroRef} />
      <main>
        <div ref={heroRef}>
          <HeroSection />
        </div>

        <div className="min-h-[10vh] w-full"></div>
        <div className="min-h-[80px] w-full flex flex-col gap-0">
          <ScrollVelocity
            texts={["\"Grow Together\"", "\"Grow Together\""]}
            velocity={100}
            className="custom-scroll-text"
          />
        </div>

        <ServicesCarousel />

        <KPRStyleTeamSection />

        <MonochromeContactSection />
      </main>
    </>
  )
}