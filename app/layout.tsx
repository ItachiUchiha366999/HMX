import type React from "react"
import type { Metadata } from "next"
import "./globals.css"
import { MonochromeCursor } from "@/components/monochrome-cursor"

export const metadata: Metadata = {
  title: "Hanumatrix Website",
  description: "Modern Hanumatrix website with animations",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <MonochromeCursor />
        {children}
      </body>
    </html>
  )
}
