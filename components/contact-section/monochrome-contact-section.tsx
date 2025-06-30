"use client"
import { MonochromeBackground } from "./components/monochrome-background"
import { MonochromeHero } from "./components/monochrome-hero"
import { MonochromeCursor } from "./components/monochrome-cursor"
import "./monochrome-styles.css"

export default function MonochromeContactSection() {
  return (
    <div className="relative min-h-screen overflow-hidden monochrome">
      <MonochromeBackground />
      <MonochromeCursor />
      <MonochromeHero />
    </div>
  )
}
