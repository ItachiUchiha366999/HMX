"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { X, ArrowLeft } from "lucide-react"
import { cn } from "@/lib/utils"
import { MonochromeAnimatedText, MonochromeGradientText } from "./monochrome-text-animations"
import { MonochromeBackground } from "./monochrome-background"

interface FormData {
  name: string
  company: string
  projectType: string
  goal: string[]
  email: string
}

interface ContactWizardProps {
  isOpen: boolean
  onClose: () => void
}

const steps = [
  "Hi, my name is",
  "My goal is",
  "You can get back to me at",
  "Thank you!",
]

const defaultGoals = [
  "WEB DEVELOPMENT",
  "APP DEVELOPMENT",
  "EVENT MANAGEMENT",
  "SOCIAL MEDIA MARKETING",
  "BUSINESS ANALYTICS",
  "GAME DEVELOPMENT",
  "AI BUSINESS SOLUTIONS",
  "OTHER",
]

const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

const initialFormData: FormData = {
  name: "",
  company: "",
  projectType: "",
  goal: [],
  email: "",
}

export function MonochromeContactWizard({ isOpen, onClose }: ContactWizardProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const [formData, setFormData] = useState<FormData>(initialFormData)
  const [isClosing, setIsClosing] = useState(false)
  const [goals, setGoals] = useState(defaultGoals)

  const totalSteps = steps.length

  useEffect(() => {
    if (isOpen) {
      setCurrentStep(0)
      setFormData(initialFormData)
      setIsClosing(false)
      
      // Check for custom goals
      const customGoals = (window as any).__customContactGoals;
      if (customGoals && Array.isArray(customGoals)) {
        setGoals(customGoals);
      } else {
        setGoals(defaultGoals);
      }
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

  const handleChange = (field: keyof FormData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const handleSubmit = async () => {
    setSubmitStatus('idle');
    try {
      // Check if there's a custom submit handler
      const customSubmit = (window as any).__customContactSubmit;
      let success = false;

      if (customSubmit) {
        // Use custom submit handler
        success = await customSubmit(formData);
      } else {
        // Default API submission
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            message: `Company: ${formData.company}\nProject Type: ${formData.projectType}\nGoals: ${formData.goal.join(', ')}`,
          }),
        });
        success = res.ok;
      }

      if (success) {
        setSubmitStatus('success');
        setIsClosing(true);
        setTimeout(() => {
          onClose();
        }, 2500);
      } else {
        setSubmitStatus('error');
      }
    } catch (err) {
      setSubmitStatus('error');
    }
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
        return formData.goal.length > 0
      case 2:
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
                placeholder="JOHN DOE"
                className="w-full max-w-md mx-auto bg-gray-800/60 backdrop-blur-sm border-white/30 rounded-full px-8 py-6 text-xl text-center text-white placeholder:text-gray-400 focus:ring-2 focus:ring-white/50 focus:bg-gray-800/80 transition-all duration-500 monochrome-input monochrome-button uppercase"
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
              transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 20 }}
            >
              <Input
                value={formData.goal.join(", ")}
                readOnly
                placeholder="SELECT YOUR GOALS..."
                className="w-full max-w-md mx-auto bg-gray-800/60 backdrop-blur-sm border-white/30 rounded-full px-8 py-6 text-xl text-center text-white placeholder:text-gray-400 focus:ring-2 focus:ring-white/50 focus:bg-gray-800/80 transition-all duration-200 monochrome-input monochrome-button mb-8 uppercase cursor-pointer"
                onKeyDown={(e) => {
                  if (e.key === "Enter" && formData.goal.length > 0) handleNext();
                }}
                tabIndex={-1}
              />
            </motion.div>
            <motion.div className="flex flex-wrap justify-center gap-3">
              {goals.map((goal, index) => {
                const selected = formData.goal.includes(goal);
                return (
                  <motion.div
                    key={goal}
                    initial={{ opacity: 0, scale: 0.8, y: 30 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{
                      delay: 0.2 + index * 0.07,
                      type: "spring",
                      stiffness: 400,
                      damping: 18,
                    }}
                    whileHover={{ scale: 1.08, y: -4 }}
                    whileTap={{ scale: 0.96 }}
                  >
                    <Button
                      type="button"
                      onClick={() => {
                        if (selected) {
                          handleChange("goal", formData.goal.filter((g) => g !== goal))
                        } else {
                          handleChange("goal", [...formData.goal, goal])
                        }
                      }}
                      className={`monochrome-button bg-gray-700/50 hover:bg-white/20 text-white border border-white/30 rounded-full px-3 py-2 text-xs sm:text-sm transition-all duration-100 backdrop-blur-sm uppercase font-semibold ${selected ? "ring-2 ring-white bg-white/20 text-black" : ""} focus:outline-none focus:ring-2 focus:ring-white hover:ring-2 hover:ring-white`}
                    >
                      {goal}
                      {selected && <span className="ml-2">✓</span>}
                    </Button>
                  </motion.div>
                )
              })}
            </motion.div>
          </motion.div>
        )

      case 2:
        return (
          <motion.div className="space-y-8">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 200, damping: 20 }}
            >
              <Input
                value={formData.email}
                onChange={(e) => handleChange("email", e.target.value)}
                placeholder="your@email.com"
                className="w-full max-w-md mx-auto bg-gray-800/60 backdrop-blur-sm border-white/30 rounded-full px-8 py-6 text-xl text-center text-white placeholder:text-gray-400 focus:ring-2 focus:ring-white/50 transition-all duration-500 monochrome-input monochrome-button uppercase"
                onKeyPress={(e) => e.key === "Enter" && isValidEmail(formData.email) && handleNext()}
                autoFocus
              />
            </motion.div>
            {formData.email && !isValidEmail(formData.email) && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-red-400 text-sm uppercase"
              >
                Please enter a valid email address (e.g., name@gmail.com)
              </motion.p>
            )}
          </motion.div>
        )

      case 3:
        return (
          <motion.div className="space-y-8">
            <div className="space-y-6">
              <motion.div
                initial={{ scale: 0.8, opacity: 0, y: 30 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                <h2 className="text-4xl md:text-6xl font-light text-white mb-4 uppercase font-sans">
                  THANK YOU, <span className="font-bold">{formData.name}</span>!
                </h2>
                <p className="text-xl text-gray-100 mb-8">
                  We'll get back to you at <span className="text-white">{formData.email}</span> soon.
                </p>
                {submitStatus === 'success' && (
                  <p className="text-green-400 text-lg mt-4">Your message was sent successfully!</p>
                )}
                {submitStatus === 'error' && (
                  <p className="text-red-400 text-lg mt-4">Failed to send your message. Please try again later.</p>
                )}
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 1.2, duration: 0.8, type: "spring", stiffness: 200, damping: 20 }}
              >
                <Button
                  onClick={handleSubmit}
                  className="monochrome-button bg-white hover:bg-gray-100 text-black px-8 py-4 rounded-full text-lg transition-all duration-500 hover:scale-105 relative overflow-hidden shadow-lg border border-white/30 uppercase"
                  disabled={submitStatus === 'success'}
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-black/10 to-transparent"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "100%" }}
                    transition={{ duration: 0.6, ease: "easeInOut" }}
                  />
                  <span className="relative z-10 uppercase">SEND</span>
                </Button>
              </motion.div>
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
          <MonochromeBackground />
        </div>

        <motion.div
          className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        />

        {/* Centered progress dots at the top, always */}
        <div className="absolute top-8 left-0 w-full flex justify-center items-center pointer-events-none" style={{ zIndex: 102 }}>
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
                    ? "bg-white scale-125 shadow-lg shadow-white/50"
                    : index < currentStep
                      ? "bg-white/70"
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
        </div>
        {/* Navigation bar with Previous and Close buttons */}
        <motion.div
          className="absolute top-8 left-0 right-0 flex justify-between items-center px-8"
          style={{ zIndex: 101 }}
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -30 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {currentStep > 0 && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              <Button
                onClick={handlePrevious}
                variant="ghost"
                className="monochrome-button text-gray-100 hover:text-white transition-all duration-500 uppercase pointer-events-auto cursor-pointer"
                style={{ cursor: 'pointer' }}
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                <span className="uppercase">PREVIOUS</span>
              </Button>
            </motion.div>
          )}
          <div className="flex-1" />
        </motion.div>

        {/* Close button at bottom right of page */}
        <motion.div
          className="fixed bottom-8 right-8"
          style={{ zIndex: 101 }}
          initial={{ opacity: 0, x: 20, y: 20 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          exit={{ opacity: 0, x: 20, y: 20 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <Button
            onClick={handleClose}
            variant="ghost"
            className="monochrome-button text-gray-100 hover:text-white transition-all duration-500 uppercase pointer-events-auto cursor-pointer bg-black/50 backdrop-blur-sm border border-white/30 rounded-full px-6 py-3"
            style={{ cursor: 'pointer' }}
          >
            <span className="uppercase">CLOSE</span>
            <X className="w-5 h-5 ml-2" />
          </Button>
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
              {/* Only show the step label heading if not on the Thank You step */}
              {currentStep !== 3 && (
                <motion.h2
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className="text-4xl md:text-6xl font-light text-white uppercase font-sans"
                >
                  <em className="italic">
                    <MonochromeAnimatedText variant="wave" className="uppercase">{steps[currentStep]}</MonochromeAnimatedText>
                  </em>
                </motion.h2>
              )}

              {renderStepContent()}

              {/* Always show Next button except on last step */}
              {currentStep < totalSteps - 1 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.8, type: "spring", stiffness: 200, damping: 20 }}
                >
                  <Button
                    onClick={handleNext}
                    disabled={!canProceed()}
                    className="monochrome-button bg-white hover:bg-gray-100 disabled:bg-gray-700/50 disabled:cursor-not-allowed text-black px-8 py-3 rounded-full transition-all duration-500 hover:scale-105 relative overflow-hidden shadow-lg border border-white/30 uppercase"
                  >
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-black/10 to-transparent"
                      initial={{ x: "-100%" }}
                      whileHover={{ x: "100%" }}
                      transition={{ duration: 0.6, ease: "easeInOut" }}
                    />
                    <span className="relative z-10 uppercase">NEXT →</span>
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