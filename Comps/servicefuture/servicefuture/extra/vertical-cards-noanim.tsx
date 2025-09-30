"use client"

import { useRef, useState } from "react"
import { X } from "lucide-react"
import HexagonHUD from "./components/HexagonHUD.static"
import { motion, AnimatePresence } from "framer-motion"

interface ServiceCard {
  id: number
  title: string
  subtitle: string
  description: string
  category: string
  year: string
  client: string
  services: string[]
  techStack: string[]
}

export default function VerticalCardsNoAnim() {
  const [selectedCard, setSelectedCard] = useState<ServiceCard | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  // Sample data - replace with your actual data
  const services: ServiceCard[] = Array.from({ length: 7 }, (_, i) => ({
    id: i + 1,
    title: `Service ${i + 1}`,
    subtitle: `Subtitle ${i + 1}`,
    description: `Description for service ${i + 1}. This is a sample description.`,
    category: `Category ${i + 1}`,
    year: "2023",
    client: `Client ${i + 1}`,
    services: ["Service A", "Service B", "Service C"],
    techStack: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  }))

  const handleCardClick = (card: ServiceCard) => {
    setSelectedCard(card)
    document.body.style.overflow = 'hidden'
  }

  const closeModal = () => {
    setSelectedCard(null)
    document.body.style.overflow = 'auto'
  }

  return (
    <div ref={containerRef} className="relative min-h-screen w-full">
      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-12 text-center">Our Services</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div 
              key={service.id}
              onClick={() => handleCardClick(service)}
              className="bg-white/5 rounded-xl p-6 cursor-pointer hover:bg-white/10 transition-colors"
            >
              <HexagonHUD>
                <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                <p className="text-gray-400">{service.subtitle}</p>
              </HexagonHUD>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedCard && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div 
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
              onClick={closeModal}
            />
            
            <motion.div 
              className="relative bg-gray-900 rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={closeModal}
                className="absolute top-4 right-4 text-gray-400 hover:text-white"
              >
                <X size={24} />
              </button>
              
              <div className="p-8">
                <div className="flex flex-col md:flex-row gap-8">
                  <div className="md:w-1/2">
                    <h2 className="text-3xl font-bold mb-2">{selectedCard.title}</h2>
                    <p className="text-gray-400 mb-6">{selectedCard.subtitle}</p>
                    <p className="text-gray-300 mb-6">{selectedCard.description}</p>
                    
                    <div className="space-y-4">
                      <div>
                            <h4 className="text-sm font-medium text-gray-400 mb-2">SERVICES</h4>
                            <div className="flex flex-wrap gap-2">
                              {selectedCard.services.map((service, i) => (
                                <span key={i} className="px-3 py-1 bg-gray-800 text-sm rounded-full">
                                  {service}
                                </span>
                              ))}
                            </div>
                          </div>
                          
                          <div>
                            <h4 className="text-sm font-medium text-gray-400 mb-2">TECH STACK</h4>
                            <div className="flex flex-wrap gap-2">
                              {selectedCard.techStack.map((tech, i) => (
                                <span key={i} className="px-3 py-1 bg-blue-900/30 text-blue-300 text-sm rounded-full">
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>
                    </div>
                  </div>
                  
                  <div className="md:w-1/2">
                    <div className="bg-gray-800/50 rounded-lg p-6 h-full">
                      <div className="space-y-4">
                        <div>
                          <h4 className="text-sm font-medium text-gray-400">CLIENT</h4>
                          <p>{selectedCard.client}</p>
                        </div>
                        
                        <div>
                          <h4 className="text-sm font-medium text-gray-400">YEAR</h4>
                          <p>{selectedCard.year}</p>
                        </div>
                        
                        <div>
                          <h4 className="text-sm font-medium text-gray-400">CATEGORY</h4>
                          <p>{selectedCard.category}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
