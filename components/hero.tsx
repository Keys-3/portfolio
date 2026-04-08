"use client"

import { Github, Linkedin, Mail, Phone, ArrowRight } from "lucide-react"
import { LeetCode } from "@/components/icons/leetcode"
import { useParallax } from "@/hooks/useScrollAnimation"
import { useTypingEffect } from "@/hooks/useTypingEffect"

interface HeroProps {
  scrollToSection: (id: string) => void
}

export default function Hero({ scrollToSection }: HeroProps) {
  const { ref: parallaxRef, style: parallaxStyle } = useParallax(0.3)
  const typedHeading = useTypingEffect("Hi, I'm Prithvi Singh Tanwar", 50)
  const typedSubtitle = useTypingEffect("A passionate full-stack developer crafting beautiful, functional digital experiences with modern web technologies", 30)

  return (
    <section id="hero"
      ref={parallaxRef}
      className="relative py-20 sm:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden"
      style={{...parallaxStyle, background: "linear-gradient(180deg, oklch(0.20 0.10 270) 0%, oklch(0.22 0.12 260) 100%)", zIndex: 10}}
    >
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/15 rounded-full mix-blend-multiply filter blur-3xl opacity-60 animate-blob" />
        <div className="absolute top-40 right-10 w-72 h-72 bg-indigo-500/10 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000" />
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-blue-400/12 rounded-full mix-blend-multiply filter blur-3xl opacity-55 animate-blob animation-delay-4000" />
        
        {/* Decorative SVG Icons */}
        <img src="/react.svg" alt="React" className="absolute top-8 right-8 w-28 h-28 object-contain opacity-50 blur-none hover:opacity-65 transition-opacity rounded-lg shadow-lg" style={{animation: 'orbit 8s ease-in-out infinite', zIndex: 0}} title="React" />
        <img src="/nodejs.svg" alt="Node.js" className="absolute bottom-8 left-8 w-24 h-24 object-contain opacity-45 blur-none hover:opacity-60 transition-opacity rounded-lg shadow-lg" style={{animation: 'bounce 5s ease-in-out infinite', zIndex: 0}} title="Node.js" />
        <img src="/javascript.svg" alt="JavaScript" className="absolute bottom-16 right-8 w-20 h-20 object-contain opacity-40 blur-none hover:opacity-55 transition-opacity rounded-lg shadow-lg" style={{animation: 'wiggle 4.5s ease-in-out infinite', zIndex: 0}} title="JavaScript" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Heading */}
        <div className="text-center mb-12 story-flow">
          
          <h2 className="text-4xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight min-h-24">
            <span className="bg-gradient-to-r from-cyan-400 via-cyan-300 to-purple-500 bg-clip-text text-transparent">
              {typedHeading}
            </span>
            <span className="animate-pulse text-cyan-400">|</span>
          </h2>

          <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed min-h-12">
            <span className="text-foreground font-semibold">{typedSubtitle}</span>
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={() => scrollToSection("about")}
              className="group relative px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/40 transition-all hover:scale-105 active:scale-95 flex items-center gap-2"
            >
              Explore My Work
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <a
              href="https://drive.google.com/file/d/1yX32Rj5Ut4onUazIUL2RoGB_capasNc9/view?usp=drive_link"
              className="px-8 py-4 border-2 border-cyan-400/50 text-foreground rounded-lg font-semibold hover:border-cyan-400 hover:bg-cyan-500/15 transition-all hover:scale-105"
            >
              Download Resume
            </a>
          </div>

        </div>

        {/* Contact Links */}
        <div className="flex flex-wrap justify-center gap-4 sm:gap-6 mt-20 animate-stagger">

          <a
            href="tel:+919315786260"
            className="group flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500/20 to-indigo-600/20 border border-blue-400/50 text-foreground hover:from-blue-500/30 hover:to-indigo-600/30 hover:border-blue-400 transition-all hover:scale-105"
          >
            <Phone size={20} className="text-blue-400" />
            <span className="text-sm font-medium">Call Me</span>
          </a>

          <a
            href="mailto:prithvis3804@gmail.com"
            className="group flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500/20 to-indigo-600/20 border border-blue-400/50 text-foreground hover:from-blue-500/30 hover:to-indigo-600/30 hover:border-blue-400 transition-all hover:scale-105"
          >
            <Mail size={20} className="text-blue-400" />
            <span className="text-sm font-medium">Email</span>
          </a>

          <a
            href="https://linkedin.com/in/prithvi-singh-533a2129"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500/20 to-indigo-600/20 border border-blue-400/50 text-foreground hover:from-blue-500/30 hover:to-indigo-600/30 hover:border-blue-400 transition-all hover:scale-105"
          >
            <Linkedin size={20} className="text-blue-400" />
            <span className="text-sm font-medium">LinkedIn</span>
          </a>

          <a
            href="https://github.com/Keys-3"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500/20 to-indigo-600/20 border border-blue-400/50 text-foreground hover:from-blue-500/30 hover:to-indigo-600/30 hover:border-blue-400 transition-all hover:scale-105"
          >
            <Github size={20} className="text-blue-400" />
            <span className="text-sm font-medium">GitHub</span>
          </a>

          <a
            href="https://leetcode.com/u/b4R0PKPXUD/"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500/20 to-indigo-600/20 border border-blue-400/50 text-foreground hover:from-blue-500/30 hover:to-indigo-600/30 hover:border-blue-400 transition-all hover:scale-105"
          >
            <LeetCode size={20} className="text-blue-400" />
            <span className="text-sm font-medium">LeetCode</span>
          </a>

        </div>

      </div>
    </section>
  )
}