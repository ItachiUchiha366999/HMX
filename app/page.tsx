"use client"

import HeroSection from "@/components/HeroSection"
import AboutSection from "@/components/AboutSection"
import ServicesSection from "@/components/ServicesSection"
import ContactSection from "@/components/ContactSection"
import PreFooterSection from "@/components/PreFooterSection"
import FooterSection from "@/components/FooterSection"

export default function Home() {
  return (
    <main className="min-h-screen py-8">
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <ContactSection />
      <PreFooterSection />
      <FooterSection />
    </main>
  )
}
