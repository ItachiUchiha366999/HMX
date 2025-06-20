"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import { Mail, Phone } from "lucide-react"

const helpOptions = ["App Development", "Website Design", "E-commerce", "Branding", "UI/UX Design", "Digital Marketing"]

const budgetOptions = ["Under 50K", "50K - 1Lac", "1Lac - 2Lac", "2Lac - 5Lac", "5Lac+", "Let's Discuss"]

export default function ContactSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [selectedHelp, setSelectedHelp] = useState<string[]>([])
  const [selectedBudget, setSelectedBudget] = useState<string>("")
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
  })

  const toggleHelpOption = (option: string) => {
    setSelectedHelp((prev) => (prev.includes(option) ? prev.filter((item) => item !== option) : [...prev, option]))
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <section id="contact" className="bg-[#141414] min-h-screen flex items-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto w-full py-20 lg:py-32">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start"
        >
          {/* Left Section - Hero Text */}
          <div className="lg:pr-8">
            <h1 className="text-6xl sm:text-7xl lg:text-8xl xl:text-9xl font-bold text-white leading-[0.9] tracking-tight font-dm-sans">
              Shall we get started?
            </h1>
          </div>

          {/* Right Section - Form */}
          <div className="space-y-12">
            {/* Help Options */}
            <div>
              <label className="block text-white text-lg sm:text-xl font-medium mb-6">I'm looking for help in...</label>
              <div className="flex flex-wrap gap-3">
                {helpOptions.map((option) => (
                  <button
                    key={option}
                    onClick={() => toggleHelpOption(option)}
                    className={`px-6 py-3 rounded-full border transition-all duration-300 text-sm sm:text-base font-medium ${
                      selectedHelp.includes(option)
                        ? "bg-white/10 border-white/40 text-white"
                        : "bg-white/5 border-white/20 text-white hover:bg-white/8 hover:border-white/30"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            {/* Budget Options */}
            <div>
              <label className="block text-white text-lg sm:text-xl font-medium mb-6">I'm willing to spend...</label>
              <div className="flex flex-wrap gap-3">
                {budgetOptions.map((option) => (
                  <button
                    key={option}
                    onClick={() => setSelectedBudget(option)}
                    className={`px-6 py-3 rounded-full border transition-all duration-300 text-sm sm:text-base font-medium ${
                      selectedBudget === option
                        ? "bg-white/10 border-white/40 text-white"
                        : "bg-white/5 border-white/20 text-white hover:bg-white/8 hover:border-white/30"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            {/* Form Fields */}
            <div className="space-y-8">
              <div>
                <label className="block text-white text-lg sm:text-xl font-medium mb-4">My Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  className="w-full bg-transparent text-white text-lg border-0 border-b border-white/20 pb-3 focus:border-white/40 focus:outline-none transition-colors duration-300 placeholder-white/50"
                  placeholder="Enter your full name"
                />
              </div>

              <div>
                <label className="block text-white text-lg sm:text-xl font-medium mb-4">My Phone no</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleInputChange("phone", e.target.value)}
                  className="w-full bg-transparent text-white text-lg border-0 border-b border-white/20 pb-3 focus:border-white/40 focus:outline-none transition-colors duration-300 placeholder-white/50"
                  placeholder="Enter your phone number"
                />
              </div>

              <div>
                <label className="block text-white text-lg sm:text-xl font-medium mb-4">My Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  className="w-full bg-transparent text-white text-lg border-0 border-b border-white/20 pb-3 focus:border-white/40 focus:outline-none transition-colors duration-300 placeholder-white/50"
                  placeholder="Enter your email address"
                />
              </div>
            </div>

            {/* Send Button */}
            <div className="pt-8">
              <button className="bg-[#FFE033] text-black px-10 py-4 rounded-full text-lg font-semibold hover:bg-[#FAD02E] transition-colors duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 transition-transform">
                Send
              </button>
            </div>

            {/* Direct Contact */}
            <div className="pt-12 space-y-4">
              <p className="text-white/80 text-base">Would you rather directly get in touch?</p>
              <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-8 space-y-3 sm:space-y-0">
                <a
                  href="mailto:support@yourbrand.com"
                  className="flex items-center space-x-3 text-white hover:text-white/80 transition-colors duration-300"
                >
                  <Mail className="w-5 h-5" />
                  <span className="text-base">support@yourbrand.com</span>
                </a>
                <a
                  href="tel:+917588460811"
                  className="flex items-center space-x-3 text-white hover:text-white/80 transition-colors duration-300"
                >
                  <Phone className="w-5 h-5" />
                  <span className="text-base">+91 75884 60811</span>
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
