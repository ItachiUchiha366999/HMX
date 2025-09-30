"use client"

interface HexagonHUDProps {
  className?: string
  children?: React.ReactNode
}

export default function HexagonHUD({ className = "", children }: HexagonHUDProps) {
  return (
    <div className={`relative inline-block ${className}`}>
      <div className="relative z-10">
        {children}
      </div>
    </div>
  )
}
