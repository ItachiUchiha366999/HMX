"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { teamData } from "@/lib/team-data"

export default function KPRStyleTeamSection() {
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  return (
    <section className="relative py-20 px-4">
      {/* Background with transparency */}
      <div className="absolute inset-0 bg-transparent" />

      {/* Section Header */}
      <div className="relative z-10 max-w-7xl mx-auto mb-16 text-center">
        <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
          Our Team
        </h2>
        <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto">
          Meet the brilliant minds behind Hanumatrix. Each member brings unique skills and expertise to deliver exceptional results.
        </p>
      </div>

      {/* Teams Grid - KPR Style */}
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
          {teamData.map((member) => (
            <motion.div
              key={member.id}
              className="group relative cursor-pointer"
              onMouseEnter={() => setHoveredId(member.id)}
              onMouseLeave={() => setHoveredId(null)}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: member.id * 0.1 }}
            >
              {/* Team Member Card - KPR Style */}
              <div className="relative aspect-[415/499] rounded-lg overflow-hidden bg-black border border-gray-700/30 hover:border-white/20 transition-all duration-300 group-hover:scale-105">

                {/* SVG Mask Background Effect */}
                <div
                  className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/80"
                  style={{
                    clipPath: 'polygon(0 0, 100% 0, 100% 85%, 85% 100%, 0 100%)'
                  }}
                />

                {/* Character Avatar/Placeholder */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative z-10">
                    <div
                      className="text-4xl md:text-6xl mb-4 filter drop-shadow-lg"
                      style={{ color: member.themeColor }}
                    >
                      {member.nickname === "Kuro" ? "🐱" : "👤"}
                    </div>
                  </div>
                </div>

                {/* Always Visible Info */}
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black via-black/80 to-transparent">
                  <h3 className="text-white font-bold text-sm md:text-base mb-1">
                    {member.nickname}
                  </h3>
                  <p className="text-gray-300 text-xs md:text-sm mb-2">
                    {member.role}
                  </p>

                  {/* Social Links Placeholder - KPR Style */}
                  <div className="flex gap-2 opacity-60">
                    <div className="w-4 h-4 bg-white/20 rounded-sm" />
                    <div className="w-4 h-4 bg-white/20 rounded-sm" />
                  </div>
                </div>

                {/* Hover Overlay - Enhanced KPR Style */}
                {hoveredId === member.id && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/70 to-transparent flex flex-col justify-end p-4"
                  >
                    <div className="text-white">
                      <h3 className="text-lg font-bold mb-1 text-white">
                        {member.nickname}
                      </h3>
                      <p className="text-sm text-gray-300 mb-1">
                        {member.realName}
                      </p>
                      <p className="text-xs text-gray-400 mb-2">
                        {member.role}
                      </p>
                      <p className="text-xs text-gray-300 mb-3 line-clamp-3">
                        {member.description}
                      </p>

                      {/* Quote - KPR Style */}
                      <div className="border-l-2 border-purple-400/50 pl-2 mb-3">
                        <p className="text-xs italic text-gray-400">
                          "{member.quote}"
                        </p>
                      </div>

                      {/* Character Class Badge */}
                      <div className="inline-block px-2 py-1 bg-purple-600/30 border border-purple-400/30 rounded text-xs text-purple-200 mb-3">
                        {member.characterClass}
                      </div>

                      {/* Interaction Hint */}
                      <div className="text-center">
                        <Link href="/about-us">
                          <button className="w-full bg-cyan-500/20 hover:bg-cyan-500/40 border border-cyan-400/30 hover:border-cyan-400/60 text-cyan-200 hover:text-white font-semibold py-2 px-4 rounded text-xs transition-all duration-200">
                            View Character Details →
                          </button>
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Subtle Glow Effect on Hover */}
                {hoveredId === member.id && (
                  <div
                    className="absolute inset-0 rounded-lg opacity-20 blur-xl"
                    style={{
                      background: `radial-gradient(circle at center, ${member.themeColor}, transparent 70%)`
                    }}
                  />
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
    </section>
  )
}