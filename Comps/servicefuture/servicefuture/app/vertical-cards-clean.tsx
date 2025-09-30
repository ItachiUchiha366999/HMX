"use client"

import { useRef, useState } from "react"
import { X } from "lucide-react"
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
  image?: string
}

export default function VerticalCardsClean() {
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
    image: `/service-${(i % 3) + 1}.jpg` // Sample image path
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
    <div ref={containerRef} className="relative min-h-screen w-full bg-gray-950">
      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-12 text-center text-white">Our Services</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div 
              key={service.id}
              onClick={() => handleCardClick(service)}
              className="bg-white/5 rounded-xl p-6 cursor-pointer hover:bg-white/10 transition-colors border border-white/5"
            >
              <div>
                <h3 className="text-xl font-semibold mb-2 text-white">{service.title}</h3>
                <p className="text-gray-400">{service.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedCard && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div 
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              onClick={closeModal}
            />
            
            <motion.div 
              className="relative bg-gray-900 rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-white/10"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={closeModal}
                className="absolute top-4 right-4 text-gray-400 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors"
              >
                <X size={20} />
              </button>
              
              <div className="p-8">
                <div className="flex flex-col md:flex-row gap-8">
                  <div className="md:w-1/2">
                    <div className="aspect-video bg-gray-800 rounded-lg mb-6 overflow-hidden">
                      {selectedCard.image && (
                        <img 
                          src={selectedCard.image} 
                          alt={selectedCard.title}
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>
                    
                    <h2 className="text-3xl font-bold mb-2 text-white">{selectedCard.title}</h2>
                    <p className="text-gray-400 mb-6">{selectedCard.subtitle}</p>
                    <p className="text-gray-300 mb-8">{selectedCard.description}</p>
                    
                    <div className="space-y-6">
                      <div>
                            <h4 className="text-sm font-medium text-gray-400 mb-3">SERVICES</h4>
                            <div className="flex flex-wrap gap-2">
                              {selectedCard.services.map((service, i) => (
                                <span 
                                  key={i} 
                                  className="px-3 py-1.5 bg-gray-800 text-sm rounded-md text-gray-300"
                                >
                                  {service}
                                </span>
                              ))}
                            </div>
                          </div>
                          
                          <div>
                            <h4 className="text-sm font-medium text-gray-400 mb-3">TECH STACK</h4>
                            <div className="flex flex-wrap gap-2">
                              {selectedCard.techStack.map((tech, i) => (
                                <span 
                                  key={i} 
                                  className="px-3 py-1.5 bg-blue-900/20 text-blue-300 text-sm rounded-md"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>
                    </div>
                  </div>
                  
                  <div className="md:w-1/2">
                    <div className="bg-gray-800/30 rounded-lg p-6 h-full">
                      <div className="space-y-6">
                        <div>
                          <h4 className="text-sm font-medium text-gray-400 mb-1">CLIENT</h4>
                          <p className="text-white">{selectedCard.client}</p>
                        </div>
                        
                        <div>
                          <h4 className="text-sm font-medium text-gray-400 mb-1">YEAR</h4>
                          <p className="text-white">{selectedCard.year}</p>
                        </div>
                        
                        <div>
                          <h4 className="text-sm font-medium text-gray-400 mb-1">CATEGORY</h4>
                          <p className="text-white">{selectedCard.category}</p>
                        </div>
                        
                        <div className="pt-4 border-t border-white/10">
                          <button className="w-full py-3 px-6 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors">
                            View Project
                          </button>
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
