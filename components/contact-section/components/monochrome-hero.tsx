"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { MonochromeContactWizard } from "./monochrome-contact-wizard"
import { Instagram, Linkedin, Play, Menu } from "lucide-react"
import { MonochromeAnimatedText, MonochromeGradientText } from "./monochrome-text-animations"
import { Input } from "@/components/ui/input"

export function MonochromeHero() {
  const [isWizardOpen, setIsWizardOpen] = useState(false)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        damping: 20,
        stiffness: 300,
      },
    },
  }

  return (
    <motion.div
      className="min-h-screen flex items-center justify-between px-8 lg:px-16 relative overflow-hidden"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div
        className="absolute top-8 left-8 z-50"
        variants={itemVariants}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <Button
          variant="outline"
          className="monochrome-button bg-black/10 border-white/30 text-white hover:bg-white/10 hover:border-white/50 rounded-full px-6 py-3 transition-all duration-300 backdrop-blur-sm group font-medium"
        >
          <Menu className="w-5 h-5 mr-2 group-hover:rotate-180 transition-transform duration-500" />
          MENU
        </Button>
      </motion.div>

      <motion.div className="flex-1 max-w-5xl pt-20" variants={itemVariants}>
        <div className="space-y-8">
          <motion.h1
            className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl font-bold text-white leading-tight tracking-tight"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            style={{ fontFamily: "'Inter', 'Helvetica Neue', sans-serif" }}
          >
            <MonochromeAnimatedText variant="wave" delay={0.5} className="block">
              Challenge us
            </MonochromeAnimatedText>
            <div className="flex items-center gap-2 sm:gap-4 mt-4 flex-wrap">
              <MonochromeAnimatedText variant="wave" delay={1} className="text-white">
                with
              </MonochromeAnimatedText>
              <motion.em
                className="italic text-2xl sm:text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl font-bold"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  type: "spring" as const,
                  damping: 15,
                  stiffness: 200,
                  delay: 1.5,
                }}
              >
                <span className="text-white uppercase">YOUR DREAMS</span>
              </motion.em>
              <motion.span
                className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl text-white font-bold self-start -mt-4"
                initial={{ opacity: 0, rotate: -180 }}
                animate={{ opacity: 1, rotate: 0 }}
                transition={{
                  type: "spring" as const,
                  damping: 12,
                  stiffness: 200,
                  delay: 2,
                }}
              >
                .
              </motion.span>
            </div>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              type: "spring" as const,
              damping: 20,
              stiffness: 300,
              delay: 2.5,
            }}
          >
            <Button
              onClick={() => setIsWizardOpen(true)}
              className="monochrome-button bg-white/80 hover:bg-gray-100/80 text-black font-semibold px-8 py-4 rounded-full text-lg transition-all duration-300 hover:scale-105 group relative overflow-hidden shadow-xl border border-white/30"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-black/10 to-transparent"
                initial={{ x: "-100%" }}
                whileHover={{ x: "100%" }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
              />
              <span className="relative z-10">LET'S CONNECT</span>
              <motion.span
                className="ml-2 relative z-10"
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
              >
                →
              </motion.span>
            </Button>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        className="hidden lg:block text-gray-100 space-y-8"
        variants={itemVariants}
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1, duration: 0.8 }}
      >
        <motion.div whileHover={{ scale: 1.02 }} transition={{ type: "spring" as const, stiffness: 400, damping: 25 }}>
          <p className="text-sm text-gray-300/70 uppercase tracking-wider mb-2 font-medium">EMAIL</p>
          <motion.a
            href="mailto:connect@hanumatrix.com"
            className="text-xl font-medium cursor-pointer hover:text-white transition-colors"
            whileHover={{
              color: "#ffffff",
              textShadow: "0 0 10px rgba(255,255,255,0.3)",
            }}
          >
            connect@hanumatrix.com
          </motion.a>
        </motion.div>

        <div className="grid grid-cols-1 gap-8">
          <motion.div whileHover={{ scale: 1.02 }} transition={{ type: "spring" as const, stiffness: 400, damping: 25 }}>
            <p className="text-sm text-gray-300/70 uppercase tracking-wider mb-2 font-medium">ADDRESS</p>
            <a
              href="https://www.google.com/maps/place/Varuna+Residency/@18.5884399,73.7992571,17z/data=!3m1!4b1!4m6!3m5!1s0x3bc2b8dc09f89457:0x6347c448bf2e81f7!8m2!3d18.5884348!4d73.801832!16s%2Fg%2F11g9mgsqhz?entry=ttu&g_ep=EgoyMDI1MDYyMy4yIKXMDSoASAFQAw%3D%3D"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm leading-relaxed font-medium underline hover:text-white transition-colors cursor-pointer"
            >
              Shop No 5, Varuna Residency,<br />
              Kate Vasti, Pimple Saudagar,<br />
              Pune, 411027
            </a>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.5 }}>
          <p className="text-sm text-gray-300/70 uppercase tracking-wider mb-4 font-medium">Contact: +91 7769042069</p>
          <p className="text-sm text-gray-300/70 uppercase tracking-wider mb-4 font-medium">FOLLOW US</p>
          <div className="flex space-x-4">
            {[Instagram, Linkedin, Play].map((Icon, index) => (
              <motion.a
                key={index}
                href="#"
                className="text-gray-300/70 hover:text-white transition-all duration-300 monochrome-button"
                whileHover={{
                  scale: 1.2,
                  rotate: 360,
                  color: "#ffffff",
                  filter: "drop-shadow(0 0 8px rgba(255,255,255,0.4))",
                }}
                whileTap={{ scale: 0.9 }}
                transition={{ type: "spring" as const, stiffness: 400, damping: 25 }}
              >
                <Icon className="w-5 h-5" />
              </motion.a>
            ))}
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute bottom-8 left-8 right-8 flex justify-between items-center text-gray-200/60 text-xs"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 3, duration: 0.8 }}
      >
        <motion.p whileHover={{ color: "#ffffff", scale: 1.05 }} className="font-medium">
          Privacy Policy
        </motion.p>
      </motion.div>

      <MonochromeContactWizard isOpen={isWizardOpen} onClose={() => setIsWizardOpen(false)} />
    </motion.div>
  )
}
