"use client"

import React, { useRef, useEffect, useState } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { TeamMember } from '@/lib/team-data'
import { PixelationEffect } from './PixelationEffect'

interface TeamCharacterCardProps {
  member: TeamMember
  index: number
  isActive?: boolean
}

export function TeamCharacterCard({ member, index, isActive = false }: TeamCharacterCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const characterRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(cardRef, { amount: 0.5 })
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)
  const [isPixelating, setIsPixelating] = useState(false)

  // Scroll-based parallax
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"]
  })

  const y = useTransform(scrollYProgress, [0, 1], [100, -100])
  const rotateX = useTransform(scrollYProgress, [0, 1], [10, -10])

  // Mouse parallax effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (characterRef.current && isHovering) {
        const rect = characterRef.current.getBoundingClientRect()
        const centerX = rect.left + rect.width / 2
        const centerY = rect.top + rect.height / 2
        const mouseX = (e.clientX - centerX) / rect.width
        const mouseY = (e.clientY - centerY) / rect.height

        setMousePosition({
          x: mouseX * 20,
          y: mouseY * 20
        })
      }
    }

    if (isHovering) {
      window.addEventListener('mousemove', handleMouseMove)
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [isHovering])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
        staggerChildren: 0.2
      }
    },
    active: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.15
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    },
    active: {
      opacity: 1,
      y: 0,
      scale: 1.02,
      transition: { duration: 0.4, ease: "easeOut" }
    }
  }

  const characterVariants = {
    hidden: { opacity: 0, scale: 0.8, x: -100 },
    visible: {
      opacity: 1,
      scale: 1,
      x: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    },
    active: {
      opacity: 1,
      scale: 1.05,
      x: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  }

  return (
    <div
      ref={cardRef}
      className="min-h-screen flex items-center justify-center relative"
    >
      <motion.div
        className="container mx-auto px-8 relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate={isActive ? "active" : isInView ? "visible" : "hidden"}
        onMouseEnter={() => {
          if (member.id === 1 || member.id === 8) {
            setIsHovering(true)
            console.log(`Mouse entered ${member.nickname} section`)
          }
        }}
        onMouseLeave={() => {
          if (member.id === 1 || member.id === 8) {
            setIsHovering(false)
            setMousePosition({ x: 0, y: 0 })
            console.log(`Mouse left ${member.nickname} section`)
          }
        }}
        onMouseMove={(e) => {
          if (member.id === 1 || member.id === 8) {
            const rect = e.currentTarget.getBoundingClientRect()
            const centerX = rect.left + rect.width / 2
            const centerY = rect.top + rect.height / 2
            const mouseX = (e.clientX - centerX) / rect.width
            const mouseY = (e.clientY - centerY) / rect.height
            const newPosition = {
              x: mouseX * 50, // Increased multiplier for more visible movement
              y: mouseY * 50
            }
            setMousePosition(newPosition)
            // Always log mouse position for debugging
            console.log(`${member.nickname} Mouse position:`, newPosition, 'Client:', e.clientX, e.clientY, 'Center:', centerX, centerY)
          }
        }}
      >
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center ${member.id === 7 ? 'lg:flex lg:flex-row-reverse' : ''} relative`}>

          {/* Ghost namejap.png in center of section with name1 and name2 on top */}
          {member.id === 8 && (
            <div className="absolute inset-0 flex items-center justify-center z-50 pointer-events-none">
              {/* namejap.png - bottom layer */}
              <img
                src="/Ghost/namejap.png"
                alt="Ghost Japanese Name"
                className="w-[400px] h-auto object-contain"
                style={{
                  filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.5))'
                }}
              />

              {/* name1.png - middle layer on top of namejap */}
              <img
                src="/Ghost/name1.png"
                alt="Ghost Name 1"
                className="absolute w-[200px] h-auto object-contain"
                style={{
                  transform: `translate(${mousePosition.x * 0.8 - 100}px, ${mousePosition.y * 0.6}px)`,
                  transition: 'transform 0.3s ease-out',
                  filter: 'drop-shadow(0 0 10px rgba(255, 255, 255, 0.8)) brightness(1.2)',
                  zIndex: 51,
                  animation: 'ghostFlicker 6s infinite ease-in-out'
                }}
              />

              {/* name2.png - top layer on top of name1 */}
              <img
                src="/Ghost/name2.png"
                alt="Ghost Name 2"
                className="absolute w-[200px] h-auto object-contain"
                style={{
                  transform: `translate(${mousePosition.x * 1.2 - 150}px, ${mousePosition.y * 0.9}px)`,
                  transition: 'transform 0.3s ease-out',
                  zIndex: 52
                }}
              />
            </div>
          )}

          {/* Character Artwork Side */}
          <motion.div
            className={`relative flex justify-center ${member.id === 7 ? 'lg:justify-end lg:flex-1' : 'lg:justify-start'}`}
            variants={characterVariants}
            style={{ y, rotateX }}
            animate={isActive ? "active" : "visible"}
          >
            <motion.div
              ref={characterRef}
              className="relative"
              animate={member.id !== 7 && member.id !== 1 && member.id !== 8 ? {
                x: isHovering ? mousePosition.x : 0,
                y: isHovering ? mousePosition.y : 0,
                rotateY: isHovering ? mousePosition.x * 0.5 : 0,
                rotateX: isHovering ? -mousePosition.y * 0.5 : 0,
              } : {}}
              transition={{
                type: "spring",
                stiffness: 150,
                damping: 15,
                mass: 0.1
              }}
            >
              {/* Character Image */}
              <div className={`flex items-center justify-center ${
                member.id === 7 ? 'w-[374px] h-[416px] md:w-[416px] md:h-[499px] lg:w-[499px] lg:h-[650px]' :
                member.id === 1 ? 'w-96 h-[200px] md:w-[500px] md:h-[450px] lg:w-[600px] lg:h-[600px]' :
                'w-72 h-80 md:w-80 md:h-96 lg:w-96 lg:h-[500px]'
              }`}>
                {member.id === 1 ? (
                  // Pixelnaut - ASTROBG and Astro with parallax
                  <div className="w-full h-full relative overflow-visible cursor-pointer">
                    {/* Background Layer - ASTROBG */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <img
                        src="/images/ASTROBG.png"
                        alt="Pixelnaut Background"
                        className="w-full h-full object-cover rounded-lg"
                        style={{
                          transform: `translate(${isHovering ? mousePosition.x * 0.4 : 0}px, ${isHovering ? mousePosition.y * 0.4 : 0}px)`,
                          transition: 'transform 0.3s ease-out'
                        }}
                      />
                    </div>

                    {/* Behind Layer - 2.png (Behind astro) */}
                    <div
                      className="absolute inset-0 flex items-center justify-center z-5"
                      style={{
                        overflow: 'visible'
                      }}
                    >
                      <img
                        src="/2.png"
                        alt="Element 2"
                        className="w-[504px] h-[504px] md:w-[540px] md:h-[540px] lg:w-[576px] lg:h-[576px] object-contain"
                        style={{
                          transform: `translate(${isHovering ? -mousePosition.x * 2.2 : 100}px, ${isHovering ? Math.abs(mousePosition.x) * 1.5 : -50 + scrollYProgress.get() * -18}px)`,
                          transition: 'transform 0.3s ease-out',
                          overflow: 'visible'
                        }}
                      />
                    </div>

                    {/* Foreground Layer - Astronaut */}
                    <div
                      className="relative z-10 flex items-center justify-center"
                      style={{
                        overflow: 'visible'
                      }}
                    >
                      <img
                        src="/images/astro.png"
                        alt="Pixelnaut Astronaut"
                        className="w-[116.12%] h-[116.12%] object-contain"
                        style={{
                          transform: `translate(${isHovering ? mousePosition.x * 2.8 : 0}px, ${isHovering ? mousePosition.y * 2.8 : 0 - 100 + scrollYProgress.get() * -30}px)`,
                          transition: 'transform 0.3s ease-out',
                          overflow: 'visible'
                        }}
                      />
                    </div>
                  </div>
                ) : member.id === 8 ? (
                  // Ghost - Custom parallax with ghostbg, ghost, name1, name2, namejap
                  <div className="w-full h-full relative overflow-visible cursor-pointer">
                    {/* Background Layer - ghostbg.png */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <img
                        src="/Ghost/ghostbg.png"
                        alt="Ghost Background"
                        className="w-full h-full object-cover rounded-lg"
                        style={{
                          transform: `translate(${mousePosition.x * 0.4}px, ${mousePosition.y * 0.4 + scrollYProgress.get() * 20}px)`,
                          transition: 'transform 0.3s ease-out'
                        }}
                      />
                    </div>

                    {/* Foreground Layer - Ghost character */}
                    <div
                      className="relative z-10 flex items-center justify-center"
                      style={{
                        overflow: 'visible'
                      }}
                    >
                      <img
                        src="/Ghost/ghost.png"
                        alt="Ghost Character"
                        className="w-[317.02%] h-[317.02%] object-contain"
                        style={{
                          transform: `translate(${mousePosition.x * 2.8}px, ${mousePosition.y * 2.8 + 100 + scrollYProgress.get() * -30}px) scale(1.52)`,
                          transition: 'transform 0.3s ease-out',
                          overflow: 'visible'
                        }}
                      />
                    </div>
                  </div>
                ) : (
                  <PixelationEffect
                    imageSrc={member.id === 7 ? "/images/KURO.png" : `https://picsum.photos/400/500?random=${member.id}`}
                    hoverImageSrc={member.id === 7 ? "/images/Kuro2.png" : `https://picsum.photos/400/500?random=${member.id + 10}`}
                    alt={member.nickname}
                    className="w-full h-full"
                    isHovering={isPixelating}
                    onHover={() => setIsPixelating(true)}
                    onLeave={() => setIsPixelating(false)}
                  />
                )}
              </div>
            </motion.div>
          </motion.div>

          {/* Character Info Side */}
          <motion.div
            className={`space-y-8 ${member.id === 7 ? 'lg:flex-1' : ''}`}
            variants={itemVariants}
            style={member.id === 1 ? {
              transform: `translate(${-mousePosition.x * 1 + 20}px, ${-mousePosition.y * 0.5 + 10}px)`,
              transition: 'transform 0.3s ease-out'
            } : member.id === 8 ? {
              transform: `translate(${-mousePosition.x * 1.2}px, ${-mousePosition.y * 0.8}px)`,
              transition: 'transform 0.3s ease-out'
            } : {}}
          >

            {/* Character Header */}
            <div className="space-y-2">
              <motion.h5
                className="text-lg font-normal tracking-[10.8px] text-gray-300 uppercase"
                variants={itemVariants}
                style={member.id === 1 ? {
                  transform: `translate(${-mousePosition.x * 2}px, ${-mousePosition.y * 0.8}px)`,
                  transition: 'transform 0.3s ease-out'
                } : member.id === 8 ? {
                  transform: `translate(${-mousePosition.x * 1.8}px, ${-mousePosition.y * 1}px)`,
                  transition: 'transform 0.3s ease-out'
                } : {}}
              >
                {member.characterClass}
              </motion.h5>
              <motion.h1
                className={`text-4xl md:text-6xl lg:text-8xl font-normal leading-tight tracking-[2px] md:tracking-[5.16px] ${member.id === 7 ? 'text-white' : 'bg-gradient-to-b from-white to-gray-300 bg-clip-text text-transparent'} transition-all duration-300 ${isPixelating ? 'pixelated-text' : ''}`}
                variants={itemVariants}
                style={member.id === 1 ? {
                  fontFamily: 'var(--font-heading, inherit)',
                  imageRendering: isPixelating ? 'pixelated' : 'auto',
                  filter: isPixelating ? 'blur(0.5px) contrast(1.1)' : 'none',
                  transform: `scale(${isPixelating ? 0.98 : 1}) translate(${-mousePosition.x * 3.5}px, ${-mousePosition.y * 1.2}px)`,
                  transition: 'transform 0.3s ease-out'
                } : member.id === 8 ? {
                  fontFamily: 'var(--font-heading, inherit)',
                  imageRendering: isPixelating ? 'pixelated' : 'auto',
                  filter: isPixelating ? 'blur(0.5px) contrast(1.1)' : 'none',
                  transform: `scale(${isPixelating ? 0.98 : 1}) translate(${-mousePosition.x * 2.8}px, ${-mousePosition.y * 1.5}px)`,
                  transition: 'transform 0.3s ease-out'
                } : {
                  fontFamily: 'var(--font-heading, inherit)',
                  imageRendering: isPixelating ? 'pixelated' : 'auto',
                  filter: isPixelating ? 'blur(0.5px) contrast(1.1)' : 'none',
                  transform: isPixelating ? 'scale(0.98)' : 'scale(1)'
                }}
              >
                {member.id === 7 ? (
                  <img
                    src="/images/Kuro3.png"
                    alt="Kuro"
                    className="w-auto object-contain inline-block"
                    style={{
                      filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.3))',
                      verticalAlign: 'baseline',
                      height: 'calc(4em - 20px)',
                      marginLeft: '-70px'
                    }}
                  />
                ) : (
                  member.nickname
                )}
              </motion.h1>
            </div>

            {/* Character Description Box */}
            <motion.div
              className="border border-gray-600/50 p-6 bg-gradient-to-b from-white/3 to-white/6 backdrop-blur-sm"
              variants={itemVariants}
              style={member.id === 1 ? {
                transform: `translate(${-mousePosition.x * 4.5}px, ${-mousePosition.y * 2}px)`,
                transition: 'transform 0.3s ease-out'
              } : {}}
            >
              <div>
                <h5 className="text-lg font-normal tracking-normal text-gray-300 mb-2 uppercase">
                  {member.role}
                </h5>
                <p className="text-gray-300/80 text-sm leading-relaxed">
                  {member.description}
                </p>
              </div>
            </motion.div>

            {/* Quote */}
            <motion.div
              className={`text-center ${member.id === 7 ? 'lg:text-right' : 'lg:text-left'}`}
              variants={itemVariants}
              style={member.id === 1 ? {
                transform: `translate(${-mousePosition.x * 2.5}px, ${-mousePosition.y * 1}px)`,
                transition: 'transform 0.3s ease-out'
              } : {}}
            >
              <p className="text-lg italic text-gray-300/80">
                "{member.quote}"
              </p>
            </motion.div>

          </motion.div>
        </div>
      </motion.div>

      {/* Ghostly flickering CSS animation for Ghost section */}
      {member.id === 8 && (
        <style jsx>{`
          @keyframes ghostFlicker {
            0% {
              filter: drop-shadow(0 0 15px rgba(255, 255, 255, 0.9)) brightness(1.3);
              opacity: 1;
            }
            2% {
              filter: drop-shadow(0 0 25px rgba(255, 255, 255, 1.2)) brightness(1.8);
              opacity: 0.3;
            }
            4% {
              filter: drop-shadow(0 0 15px rgba(255, 255, 255, 0.9)) brightness(1.5);
              opacity: 1;
            }
            6% {
              filter: drop-shadow(0 0 30px rgba(255, 255, 255, 1.5)) brightness(2);
              opacity: 0.1;
            }
            8% {
              filter: drop-shadow(0 0 20px rgba(255, 255, 255, 1)) brightness(1.3);
              opacity: 0.8;
            }
            12% {
              filter: drop-shadow(0 0 5px rgba(255, 255, 255, 0.5)) brightness(0.9);
              opacity: 0.2;
            }
            15% {
              filter: drop-shadow(0 0 35px rgba(255, 255, 255, 1.8)) brightness(2.2);
              opacity: 1;
            }
            18% {
              filter: drop-shadow(0 0 15px rgba(255, 255, 255, 0.8)) brightness(1.2);
              opacity: 0.6;
            }
            22% {
              filter: drop-shadow(0 0 40px rgba(255, 255, 255, 2)) brightness(2.5);
              opacity: 0.1;
            }
            25% {
              filter: drop-shadow(0 0 15px rgba(255, 255, 255, 0.9)) brightness(1.3);
              opacity: 1;
            }
            50% {
              filter: drop-shadow(0 0 15px rgba(255, 255, 255, 0.9)) brightness(1.3);
              opacity: 1;
            }
            100% {
              filter: drop-shadow(0 0 15px rgba(255, 255, 255, 0.9)) brightness(1.3);
              opacity: 1;
            }
          }
        `}</style>
      )}
    </div>
  )
}