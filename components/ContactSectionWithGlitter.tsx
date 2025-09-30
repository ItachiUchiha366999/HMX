"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { Instagram, Linkedin, Play } from "lucide-react"
import GlitteryBackground from "./GlitteryBackground"
import { MonochromeContactWizard } from "./monochrome-contact-wizard"

export default function ContactSectionWithGlitter() {
  const [isWizardOpen, setIsWizardOpen] = useState(false)

  return (
    <section className="relative min-h-screen overflow-hidden" style={{ zIndex: 15 }}>
      {/* Glittery Background with slide-down animation */}
      <motion.div
        className="absolute inset-0 w-full h-full"
        initial={{ y: "-100%" }}
        whileInView={{ y: "0%" }}
        transition={{
          type: "spring",
          damping: 25,
          stiffness: 100,
          duration: 1.2,
        }}
        viewport={{ once: true, margin: "-20%" }}
      >
        <GlitteryBackground
          showHanumatrixText={true}
          showSocialIcons={false}
          className="w-full h-full"
        />
      </motion.div>

      {/* Main Content Overlay */}
      <motion.div
        className="relative z-20 min-h-screen flex items-center justify-between px-8 lg:px-16 overflow-hidden backdrop-blur-sm bg-black/10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          staggerChildren: 0.3,
          delayChildren: 0.8, // Delay content until background slides in
        }}
      >
        {/* Left Side - Main Text */}
        <motion.div
          className="flex-1 max-w-5xl pt-20"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            type: "spring",
            damping: 20,
            stiffness: 300,
            delay: 1.2,
          }}
        >
          <div className="space-y-8">
            <motion.h1
              className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl font-bold text-white leading-tight tracking-tight"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.5 }}
              style={{
                fontFamily: "'Inter', 'Helvetica Neue', sans-serif",
                textShadow: '0 0 20px rgba(0,0,0,0.8), 0 0 40px rgba(0,0,0,0.6)'
              }}
            >
              <div className="block">
                Challenge us
              </div>
              <div className="flex items-center gap-2 sm:gap-4 mt-4 flex-wrap">
                <span className="text-white">
                  with
                </span>
                <motion.em
                  className="italic text-2xl sm:text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl font-bold"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    type: "spring",
                    damping: 15,
                    stiffness: 200,
                    delay: 2.5,
                  }}
                >
                  <span className="text-white uppercase">YOUR DREAMS</span>
                </motion.em>
                <motion.span
                  className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl text-white font-bold self-start -mt-4"
                  initial={{ opacity: 0, rotate: -180 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  transition={{
                    type: "spring",
                    damping: 12,
                    stiffness: 200,
                    delay: 3,
                  }}
                >
                  .
                </motion.span>
              </div>
            </motion.h1>

            <motion.button
              onClick={() => setIsWizardOpen(true)}
              className="bg-white/60 hover:bg-white/80 text-black font-semibold px-8 py-4 rounded-full text-lg transition-all duration-300 hover:scale-105 group relative overflow-hidden shadow-2xl border-2 border-white/40 backdrop-blur-sm"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                type: "spring",
                damping: 20,
                stiffness: 300,
                delay: 3.5,
              }}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent"
                initial={{ x: "-100%" }}
                whileHover={{ x: "100%" }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
              />
              <span className="relative z-10 font-bold">LET'S CONNECT</span>
              <motion.span
                className="ml-2 relative z-10"
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
              >
                →
              </motion.span>
            </motion.button>
          </div>
        </motion.div>

        {/* Right Side - Contact Information */}
        <motion.div
          className="hidden lg:block text-white space-y-8 backdrop-blur-md bg-black/20 p-8 rounded-xl border border-white/20"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 2, duration: 0.8 }}
          style={{
            textShadow: '0 0 10px rgba(0,0,0,0.8)'
          }}
        >
          <motion.div whileHover={{ scale: 1.02 }} transition={{ type: "spring", stiffness: 400, damping: 25 }}>
            <p className="text-sm text-gray-200/90 uppercase tracking-wider mb-2 font-medium">EMAIL</p>
            <motion.a
              href="mailto:connect@hanumatrix.com"
              className="text-xl font-medium cursor-pointer hover:text-cyan-200 transition-colors"
              whileHover={{
                color: "#a5f3fc",
                textShadow: "0 0 15px rgba(165,243,252,0.5)",
              }}
            >
              connect@hanumatrix.com
            </motion.a>
          </motion.div>

          <motion.div whileHover={{ scale: 1.02 }} transition={{ type: "spring", stiffness: 400, damping: 25 }}>
            <p className="text-sm text-gray-200/90 uppercase tracking-wider mb-2 font-medium">ADDRESS</p>
            <a
              href="https://www.google.com/maps/place/Varuna+Residency/@18.5884399,73.7992571,17z"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm leading-relaxed font-medium underline hover:text-cyan-200 transition-colors cursor-pointer"
            >
              Shop No 5, Varuna Residency,<br />
              Kate Vasti, Pimple Saudagar,<br />
              Pune, 411027
            </a>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.5 }}>
            <p className="text-sm text-gray-200/90 uppercase tracking-wider mb-4 font-medium">Contact: +91 7769042069</p>
            <p className="text-sm text-gray-200/90 uppercase tracking-wider mb-4 font-medium">FOLLOW US</p>
            <div className="flex space-x-4">
              {[Instagram, Linkedin, Play].map((Icon, index) => (
                <motion.a
                  key={index}
                  href="#"
                  className="text-white hover:text-cyan-200 transition-all duration-300"
                  whileHover={{
                    scale: 1.2,
                    rotate: 360,
                    color: "#a5f3fc",
                    filter: "drop-shadow(0 0 12px rgba(165,243,252,0.6))",
                  }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Privacy Policy */}
      <motion.div
        className="absolute bottom-8 left-8 right-8 flex justify-between items-center text-white/80 text-xs z-30"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 4, duration: 0.8 }}
        style={{
          textShadow: '0 0 10px rgba(0,0,0,0.8)'
        }}
      >
        <Link href="/privacy-policy">
          <motion.p whileHover={{ color: "#a5f3fc", scale: 1.05 }} className="font-medium cursor-pointer">
            Privacy Policy
          </motion.p>
        </Link>
      </motion.div>

      {/* Contact Wizard */}
      <MonochromeContactWizard isOpen={isWizardOpen} onClose={() => setIsWizardOpen(false)} />
    </section>
  )
}