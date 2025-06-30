"use client"

import { motion, useAnimation, useInView } from "framer-motion"
import { useEffect, useRef } from "react"
import type { ReactNode } from "react"

interface AnimatedTextProps {
  children: ReactNode
  className?: string
  delay?: number
  variant?: "typewriter" | "wave" | "glow" | "split"
}

export function MonochromeAnimatedText({ children, className = "", delay = 0, variant = "wave" }: AnimatedTextProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true })
  const controls = useAnimation()

  useEffect(() => {
    if (isInView) controls.start("visible")
  }, [isInView, controls])

  const getString = (node: ReactNode) => {
    if (typeof node === "string") return node
    if (typeof node === "number") return node.toString()
    return null
  }

  const text = getString(children)
  if (text === null) {
    return (
      <motion.span
        ref={ref}
        className={className}
        initial={{ opacity: 0 }}
        animate={controls}
        variants={{ visible: { opacity: 1, transition: { delay } } }}
      >
        {children}
      </motion.span>
    )
  }
  const letters = text.split("")

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delay,
        staggerChildren: variant === "typewriter" ? 0.05 : 0.02,
        delayChildren: 0.1,
      },
    },
  }

  const letterVariants = {
    wave: {
      hidden: { opacity: 0, y: 50, rotateX: -90 },
      visible: {
        opacity: 1,
        y: 0,
        rotateX: 0,
        transition: {
          type: "spring",
          damping: 12,
          stiffness: 200,
          duration: 0.8,
        },
      },
    },
    typewriter: {
      hidden: { opacity: 0, width: 0 },
      visible: {
        opacity: 1,
        width: "auto",
        transition: {
          duration: 0.1,
          ease: "easeOut",
        },
      },
    },
    glow: {
      hidden: { opacity: 0, scale: 0.8, filter: "blur(10px)" },
      visible: {
        opacity: 1,
        scale: 1,
        filter: "blur(0px)",
        transition: {
          type: "spring",
          damping: 15,
          stiffness: 300,
        },
      },
    },
    split: {
      hidden: { opacity: 0, y: 100, skewY: 7 },
      visible: {
        opacity: 1,
        y: 0,
        skewY: 0,
        transition: {
          type: "spring",
          damping: 20,
          stiffness: 300,
        },
      },
    },
  }

  return (
    <motion.div
      ref={ref}
      className={`inline-block ${className}`}
      variants={containerVariants}
      initial="hidden"
      animate={controls}
    >
      {letters.map((letter, index) => (
        <motion.span
          key={index}
          className="inline-block"
          variants={letterVariants[variant as keyof typeof letterVariants]}
          whileHover={{
            scale: 1.1,
            color: "#ffffff",
            textShadow: "0 0 15px rgba(255,255,255,0.4)",
            transition: { duration: 0.2 },
          }}
        >
          {letter === " " ? "\u00A0" : letter}
        </motion.span>
      ))}
    </motion.div>
  )
}

export function MonochromeGradientText({ children, className = "" }: { children: string; className?: string }) {
  return (
    <motion.span
      className={`bg-gradient-to-r from-white via-gray-300 to-gray-500 bg-clip-text text-transparent ${className}`}
      initial={{ backgroundPosition: "0% 50%" }}
      animate={{ backgroundPosition: "100% 50%" }}
      transition={{
        duration: 3,
        repeat: Number.POSITIVE_INFINITY,
        repeatType: "reverse",
        ease: "easeInOut",
      }}
      style={{
        backgroundSize: "200% 200%",
      }}
    >
      {children}
    </motion.span>
  )
}
