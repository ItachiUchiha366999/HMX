"use client"

import { useRef } from "react"
import Navbar from "@/components/Navbar"
import TeamCharacterSection from "@/components/TeamCharacterSection"
import FooterSection from "@/components/FooterSection"
import StarfieldBackground from "@/components/StarfieldBackground"
import LightReactiveBackground from "@/components/OilPaintBackground"

export default function AboutUs() {
  const heroRef = useRef<HTMLDivElement>(null)
  const footerRef = useRef<HTMLDivElement>(null)

  return (
    <>
      <StarfieldBackground />
      <LightReactiveBackground />
      <Navbar heroRef={heroRef} footerRef={footerRef} />
      <main>
        <div className="min-h-screen w-full pt-20">
          <TeamCharacterSection />
        </div>

        <div ref={footerRef}>
          <FooterSection />
        </div>
      </main>
    </>
  )
}