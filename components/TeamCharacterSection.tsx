"use client"

import React, { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { teamData, TeamMember } from '@/lib/team-data'
import { TeamCharacterCard } from './TeamCharacterCard'
import { useCharacterNavigation } from '@/hooks/useCharacterNavigation'

export default function TeamCharacterSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const {
    currentCharacter,
    setCharacterRef,
    nextCharacter,
    prevCharacter,
    scrollToCharacter,
    isScrolling,
    totalCharacters
  } = useCharacterNavigation({
    totalCharacters: teamData.filter(member => member.nickname === "Pixelnaut" || member.nickname === "Kuro" || member.nickname === "Ghost").length,
    containerRef: sectionRef
  })

  // Filter team data to show only Pixelnaut, Kuro, and Ghost
  const filteredTeamData = teamData.filter(member => member.nickname === "Pixelnaut" || member.nickname === "Kuro" || member.nickname === "Ghost")

  return (
    <section
      ref={sectionRef}
      className="relative bg-transparent overflow-hidden"
      style={{ zIndex: 10 }}
    >
      {/* Navigation Controls */}
      <div className="absolute right-8 top-1/2 transform -translate-y-1/2 z-50 flex flex-col gap-4">
        {/* Character Indicators */}
        <div className="flex flex-col gap-2">
          {filteredTeamData.map((_, index) => (
            <button
              key={index}
              onClick={() => scrollToCharacter(index)}
              className={`w-3 h-3 rounded-full border-2 transition-all duration-300 ${
                currentCharacter === index
                  ? 'bg-white border-white scale-125'
                  : 'bg-transparent border-white/50 hover:border-white hover:scale-110'
              }`}
              disabled={isScrolling}
              aria-label={`Go to character ${index + 1}`}
            />
          ))}
        </div>

      </div>



      {/* Character Cards Container */}
      <div className="relative z-20">
        {filteredTeamData.map((member, index) => (
          <div
            key={member.id}
            ref={setCharacterRef(index)}
            className="snap-start"
          >
            <TeamCharacterCard
              member={member}
              index={index}
              isActive={currentCharacter === index}
            />
          </div>
        ))}
      </div>

      {/* Enhanced CSS for smooth scrolling */}
      <style jsx>{`
        section {
          scroll-behavior: smooth;
        }

        @media (prefers-reduced-motion: no-preference) {
          section {
            scroll-snap-type: y proximity;
          }
        }
      `}</style>
    </section>
  )
}