"use client"

import { useEffect, useState } from "react"

export function Background3D() {
  const [parallaxOffset, setParallaxOffset] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      setParallaxOffset(window.scrollY * 0.5)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Web dev icons as floating elements
  const icons = [
    { id: 1, symbol: "{ }", label: "JavaScript" },
    { id: 2, symbol: "</>", label: "HTML" },
    { id: 3, symbol: "≋", label: "CSS" },
    { id: 4, symbol: "⚛", label: "React" },
    { id: 5, symbol: "⬢", label: "Node.js" },
    { id: 6, symbol: "⎇", label: "Git" },
  ]

  return (
    <div className="background-3d-container">
      {/* Animated gradient orbs */}
      <div className="gradient-orb orb-1"></div>
      <div className="gradient-orb orb-2"></div>
      <div className="gradient-orb orb-3"></div>

      {/* Parallax layers */}
      <div className="background-layer layer-1"></div>
      <div className="background-layer layer-2"></div>
      <div className="background-layer layer-3"></div>

      {/* Floating 3D shapes */}
      <div className="floating-shape shape-1"></div>
      <div className="floating-shape shape-2"></div>
      <div className="floating-shape shape-3"></div>
      <div className="floating-shape shape-4"></div>

      {/* Floating Web Dev Icons */}
      {icons.map((icon, index) => (
        <div
          key={icon.id}
          className={`floating-icon icon-${index + 1}`}
          title={icon.label}
          style={{
            transform: `translateY(${parallaxOffset * (0.05 * (index % 3))}px)`,
          }}
        >
          {icon.symbol}
        </div>
      ))}

      {/* Decorative mesh/grid pattern for depth */}
      <svg
        className="absolute top-0 left-0 w-full h-full opacity-3 pointer-events-none"
        style={{
          transform: `translateY(${parallaxOffset * 0.3}px)`,
        }}
      >
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path
              d="M 40 0 L 0 0 0 40"
              fill="none"
              stroke="rgba(56, 189, 248, 0.2)"
              strokeWidth="0.5"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
    </div>
  )
}
