"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { teamData } from "@/lib/team-data"

export default function TeamsGrid() {
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  return (
    <section id="team" className="relative bg-black py-20 px-4">
      {/* Section Header */}
      <div className="max-w-7xl mx-auto mb-16 text-center">
        <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
          Our Team
        </h2>
        <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto">
          Meet the brilliant minds behind Hanumatrix. Each member brings unique skills and expertise to deliver exceptional results.
        </p>
      </div>

      {/* Teams Grid */}
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
          {teamData.map((member, index) => (
            <div
              key={member.id}
              className="group relative cursor-pointer"
              onMouseEnter={() => setHoveredId(member.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Team Member Card */}
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-gradient-to-b from-gray-800 to-gray-900 border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300">

                {/* Character Image/Placeholder */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div
                    className="text-6xl"
                    style={{ color: member.themeColor }}
                  >
                    {member.nickname === "Kuro" ? "🐱" : "👤"}
                  </div>
                </div>

                {/* Always Visible Name */}
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-white font-semibold text-sm md:text-base">{member.nickname}</h3>
                  <p className="text-gray-400 text-xs md:text-sm">{member.role}</p>
                </div>

                {/* Hover Overlay */}
                {hoveredId === member.id && (
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent flex flex-col justify-end p-4">
                    <div className="text-white">
                      <h3 className="text-lg font-bold mb-1">{member.nickname}</h3>
                      <p className="text-sm text-gray-300 mb-1">{member.realName}</p>
                      <p className="text-xs text-gray-400 mb-3">{member.role}</p>

                      {/* Click to Know More */}
                      <Link href="/about-us">
                        <button className="w-full bg-cyan-500 hover:bg-cyan-400 text-black font-semibold py-2 px-4 rounded-lg text-sm transition-colors duration-200">
                          Click to Know More
                        </button>
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}