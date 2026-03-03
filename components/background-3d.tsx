"use client"

import { useEffect, useState } from "react"

export function Background3D() {
  const [parallaxOffset, setParallaxOffset] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      setParallaxOffset(window.scrollY * 0.5)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Main floating images (bright projects/tech)
  const floatingImages = []

  // Additional decorative web dev icons (smaller, subtle)
  const decorativeIcons = []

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

      {/* Main Floating Images */}
      {floatingImages.map((img) => (
        <div
          key={img.id}
          className={`floating-icon-wrapper ${img.position}`}
          style={{
            transform: `translateY(${parallaxOffset * (0.03 * (img.id % 3))}px)`,
          }}
        >
          <img
            src={img.src}
            alt={img.alt}
            className="floating-icon-img"
            loading="lazy"
            decoding="async"
          />
        </div>
      ))}

      {/* Decorative Web Dev Icons */}
      {decorativeIcons.map((deco) => (
        <div
          key={`deco-${deco.id}`}
          className="decorative-icon"
          style={{
            ...deco.pos,
            animationDelay: `${deco.delay}s`,
            transform: `translateY(${parallaxOffset * 0.02}px)`,
          }}
          title={deco.label}
        >
          {deco.icon}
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
