"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { X, ArrowLeft } from "lucide-react"
import { cn } from "@/lib/utils"
import { AnimatedText, GradientText } from "./enhanced-text-animations"
import { AnimatedBackground } from "./animated-background"

interface FormData {
  name: string
  company: string
  projectType: string
  goal: string
  email: string
}

interface ContactWizardProps {
  isOpen: boolean
  onClose: () => void
}

const steps = [
  "Hi, my name is",
  "I work at",
  "I would like you to create",
  "My goal is",
  "You can get back to me at",
  "Thank you!",
]

const projectTypes = ["AN AR EXPERIENCE", "A VIRTUAL WORLD", "DISPLAY ADVERTISING", "A BRANDED GAME"]
const goals = ["TO RAISE AWARENESS", "TO BUILD LOYALTY", "TO REACTIVATE AUDIENCES", "TO BOOST SALES"]

const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

const initialFormData: FormData = {
  name: "",
  company: "",
  projectType: "",
  goal: "",
  email: "",
}

export function ContactWizard({ isOpen, onClose }: ContactWizardProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const [formData, setFormData] = useState<FormData>(initialFormData)
  const [isClosing, setIsClosing] = useState(false)

  const totalSteps = steps.length

  useEffect(() => {
    if (isOpen) {
      setCurrentStep(0)
      setFormData(initialFormData)
      setIsClosing(false)
    }
  }, [isOpen])

  const handleNext = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = () => {
    console.log("Form submitted:", formData)
    setIsClosing(true)
    setTimeout(() => {
      onClose()
    }, 2500)
  }

  const handleClose = () => {
    setIsClosing(true)
    setTimeout(() => {
      setCurrentStep(0)
      setFormData(initialFormData)
      onClose()
    }, 1500)
  }

  const canProceed = () => {
    switch (currentStep) {
      case 0:
        return formData.name.trim().length > 0
      case 1:
        return formData.company.trim().length > 0
      case 2:
        return formData.projectType.trim().length > 0
      case 3:
        return formData.goal.trim().length > 0
      case 4:
        return isValidEmail(formData.email)
      default:
        return true
    }
  }

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <motion.div className="space-y-8">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 200, damping: 20 }}
            >
              <Input
                value={formData.name}
                onChange={(e) => handleChange("name", e.target.value)}
                placeholder="John Doe"
                className="w-full max-w-md mx-auto bg-slate-800/60 backdrop-blur-sm border-cyan-500/30 rounded-full px-8 py-6 text-xl text-center text-white placeholder:text-slate-400 focus:ring-2 focus:ring-cyan-400/50 focus:bg-slate-800/80 transition-all duration-500 enhanced-input futuristic-button"
                onKeyPress={(e) => e.key === "Enter" && canProceed() && handleNext()}
                autoFocus
              />
            </motion.div>
          </motion.div>
        )

      case 1:
        return (
          <motion.div className="space-y-8">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 200, damping: 20 }}
            >
              <Input
                value={formData.company}
                onChange={(e) => handleChange("company", e.target.value)}
                placeholder="company name"
                className="w-full max-w-md mx-auto bg-slate-800/60 backdrop-blur-sm border-cyan-500/30 rounded-full px-8 py-6 text-xl text-center text-white placeholder:text-slate-400 focus:ring-2 focus:ring-cyan-400/50 focus:bg-slate-800/80 transition-all duration-500 enhanced-input futuristic-button"
                onKeyPress={(e) => e.key === "Enter" && canProceed() && handleNext()}
                autoFocus
              />
            </motion.div>
          </motion.div>
        )

      case 2:
        return (
          <motion.div className="space-y-8">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 20 }}
            >
              <Input
                value={formData.projectType}
                onChange={(e) => handleChange("projectType", e.target.value)}
                placeholder="anything you want"
                className="w-full max-w-md mx-auto bg-slate-800/60 backdrop-blur-sm border-cyan-500/30 rounded-full px-8 py-6 text-xl text-center text-white placeholder:text-slate-400 focus:ring-2 focus:ring-cyan-400/50 focus:bg-slate-800/80 transition-all duration-500 enhanced-input futuristic-button mb-8"
                onKeyPress={(e) => e.key === "Enter" && canProceed() && handleNext()}
                autoFocus
              />
            </motion.div>
            <motion.div className="flex flex-wrap justify-center gap-4">
              {projectTypes.map((type, index) => (
                <motion.div
                  key={type}
                  initial={{ opacity: 0, scale: 0.8, y: 30 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{
                    delay: 0.4 + index * 0.1,
                    type: "spring",
                    stiffness: 300,
                    damping: 25,
                  }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    onClick={() => {
                      handleChange("projectType", type)
                      setTimeout(handleNext, 400)
                    }}
                    className="futuristic-button bg-slate-700/50 hover:bg-cyan-500/20 text-white border border-cyan-500/30 rounded-full px-6 py-3 transition-all duration-500 backdrop-blur-sm"
                  >
                    {type}
                    <span className="ml-2 text-cyan-400">+</span>
                  </Button>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        )

      case 3:
        return (
          <motion.div className="space-y-8">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 20 }}
            >
              <Input
                value={formData.goal}
                onChange={(e) => handleChange("goal", e.target.value)}
                placeholder="world domination"
                className="w-full max-w-md mx-auto bg-slate-800/60 backdrop-blur-sm border-cyan-500/30 rounded-full px-8 py-6 text-xl text-center text-white placeholder:text-slate-400 focus:ring-2 focus:ring-cyan-400/50 focus:bg-slate-800/80 transition-all duration-500 enhanced-input futuristic-button mb-8"
                onKeyPress={(e) => e.key === "Enter" && canProceed() && handleNext()}
                autoFocus
              />
            </motion.div>
            <motion.div className="flex flex-wrap justify-center gap-4">
              {goals.map((goal, index) => (
                <motion.div
                  key={goal}
                  initial={{ opacity: 0, scale: 0.8, y: 30 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{
                    delay: 0.4 + index * 0.1,
                    type: "spring",
                    stiffness: 300,
                    damping: 25,
                  }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    onClick={() => {
                      handleChange("goal", goal)
                      setTimeout(handleNext, 400)
                    }}
                    className="futuristic-button bg-slate-700/50 hover:bg-cyan-500/20 text-white border border-cyan-500/30 rounded-full px-6 py-3 transition-all duration-500 backdrop-blur-sm"
                  >
                    {goal}
                    <span className="ml-2 text-cyan-400">+</span>
                  </Button>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        )

      case 4:
        return (
          <motion.div className="space-y-8">
            <div className="space-y-4">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.3, type: "spring", stiffness: 200, damping: 20 }}
              >
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  placeholder="email address"
                  className={cn(
                    "w-full max-w-md mx-auto backdrop-blur-sm border-cyan-500/30 rounded-full px-8 py-6 text-xl text-center text-white placeholder:text-slate-400 focus:ring-2 focus:ring-cyan-400/50 transition-all duration-500 enhanced-input futuristic-button",
                    formData.email && !isValidEmail(formData.email)
                      ? "bg-red-900/40 focus:bg-red-900/60 focus:ring-red-400/50 border-red-500/50"
                      : "bg-slate-800/60 focus:bg-slate-800/80",
                  )}
                  onKeyPress={(e) => e.key === "Enter" && canProceed() && handleNext()}
                  autoFocus
                />
              </motion.div>
              {formData.email && !isValidEmail(formData.email) && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="text-red-400 text-sm"
                >
                  Please enter a valid email address (e.g., name@gmail.com)
                </motion.p>
              )}
            </div>
          </motion.div>
        )

      case 5:
        return (
          <motion.div className="space-y-8">
            <div className="space-y-6">
              <motion.div
                initial={{ scale: 0.8, opacity: 0, y: 30 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                <h2 className="text-4xl md:text-6xl font-light text-white mb-4">
                  <AnimatedText variant="wave">Thank you, </AnimatedText>
                  <GradientText>{formData.name}</GradientText>
                  <AnimatedText variant="wave" delay={0.5}>
                    !
                  </AnimatedText>
                </h2>
                <p className="text-xl text-cyan-100 mb-8">
                  We'll get back to you at <span className="text-cyan-400">{formData.email}</span> soon.
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 1.2, duration: 0.8, type: "spring", stiffness: 200, damping: 20 }}
              >
                <Button
                  onClick={handleSubmit}
                  className="futuristic-button bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white px-8 py-4 rounded-full text-lg transition-all duration-500 hover:scale-105 relative overflow-hidden shadow-lg border border-cyan-400/30"
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "100%" }}
                    transition={{ duration: 0.6, ease: "easeInOut" }}
                  />
                  <span className="relative z-10">Send My Brief</span>
                </Button>
              </motion.div>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.8, duration: 0.8 }}
                className="text-slate-400 text-sm"
              >
                You can submit another brief anytime by clicking "Let's Start a Project" again.
              </motion.p>
            </div>
          </motion.div>
        )

      default:
        return null
    }
  }

  if (!isOpen) return null

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key="wizard"
        initial={{ opacity: 0, scale: 1.05, filter: "blur(20px)" }}
        animate={{
          opacity: 1,
          scale: 1,
          filter: "blur(0px)",
          transition: {
            duration: 1.5,
            ease: [0.25, 0.46, 0.45, 0.94],
            staggerChildren: 0.2,
          },
        }}
        exit={{
          opacity: 0,
          scale: 0.95,
          filter: "blur(10px)",
          transition: {
            duration: 1.2,
            ease: [0.25, 0.46, 0.45, 0.94],
          },
        }}
        className="fixed inset-0 flex items-center justify-center"
        style={{ zIndex: 100 }}
      >
        <div className="absolute inset-0">
          <AnimatedBackground />
        </div>

        <motion.div
          className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        />

        <motion.div
          className="absolute top-8 left-0 right-0 flex justify-between items-center px-8"
          style={{ zIndex: 101 }}
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -30 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {currentStep > 0 && currentStep < totalSteps - 1 && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              <Button
                onClick={handlePrevious}
                variant="ghost"
                className="futuristic-button text-cyan-100 hover:text-white transition-all duration-500"
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                PREVIOUS
              </Button>
            </motion.div>
          )}
          <div className="flex-1" />
          <motion.div
            className="flex items-center space-x-2"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            {Array.from({ length: totalSteps }, (_, index) => (
              <motion.div
                key={index}
                className={`w-2 h-2 rounded-full transition-all duration-500 ${
                  index === currentStep
                    ? "bg-cyan-400 scale-125 shadow-lg shadow-cyan-400/50"
                    : index < currentStep
                      ? "bg-cyan-400/70"
                      : "bg-white/20"
                }`}
                initial={{ scale: 0 }}
                animate={{ scale: index <= currentStep ? 1 : 0.8 }}
                transition={{
                  delay: index * 0.1,
                  type: "spring",
                  stiffness: 300,
                  damping: 20,
                }}
                whileHover={{ scale: 1.3 }}
              />
            ))}
          </motion.div>
          <div className="flex-1 flex justify-end">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              <Button
                onClick={handleClose}
                variant="ghost"
                className="futuristic-button text-cyan-100 hover:text-white transition-all duration-500"
              >
                CLOSE
                <X className="w-5 h-5 ml-2" />
              </Button>
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          className="w-full max-w-4xl px-8"
          style={{ zIndex: 101 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{
                opacity: 0,
                y: 60,
                scale: 0.9,
                rotateX: -20,
                filter: "blur(10px)",
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
                rotateX: 0,
                filter: "blur(0px)",
                transition: {
                  duration: 1.2,
                  ease: [0.25, 0.46, 0.45, 0.94],
                  staggerChildren: 0.15,
                  delayChildren: 0.1,
                },
              }}
              exit={{
                opacity: 0,
                y: -40,
                scale: 0.95,
                rotateX: 10,
                filter: "blur(5px)",
                transition: {
                  duration: 0.8,
                  ease: [0.25, 0.46, 0.45, 0.94],
                },
              }}
              className="text-center space-y-8"
            >
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="text-4xl md:text-6xl font-light text-white"
              >
                <em className="italic">
                  <AnimatedText variant="wave">{steps[currentStep]}</AnimatedText>
                </em>
              </motion.h2>

              {renderStepContent()}

              {currentStep < totalSteps - 1 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.8, type: "spring", stiffness: 200, damping: 20 }}
                >
                  <Button
                    onClick={handleNext}
                    disabled={!canProceed()}
                    className="futuristic-button bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 disabled:bg-slate-700/50 disabled:cursor-not-allowed text-white px-8 py-3 rounded-full transition-all duration-500 hover:scale-105 relative overflow-hidden shadow-lg border border-cyan-400/30"
                  >
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent"
                      initial={{ x: "-100%" }}
                      whileHover={{ x: "100%" }}
                      transition={{ duration: 0.6, ease: "easeInOut" }}
                    />
                    <span className="relative z-10">Next →</span>
                  </Button>
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
