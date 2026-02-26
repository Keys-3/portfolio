"use client"

import { Github, Linkedin, Mail, Phone } from "lucide-react"
import { LeetCode } from "@/components/icons/leetcode"
import { useParallax } from "@/hooks/useScrollAnimation"

interface HeroProps {
  scrollToSection: (id: string) => void
}

export default function Hero({ scrollToSection }: HeroProps) {
  const { ref: parallaxRef, offset = 0 } = useParallax(0.3)

  return (
    <section
      ref={parallaxRef}
      className="relative py-20 sm:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-primary/5 to-background"
      style={{ transform: `translateY(${offset * 0.1}px)` }}
    >
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-12 animate-fade-in-up">
          
          <h2 className="text-4xl sm:text-6xl font-bold mb-6 leading-tight">
            Hi, I'm{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Prithvi Singh Tanwar
            </span>
          </h2>

          <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            A passionate developer crafting beautiful, functional digital experiences with modern web technologies
          </p>

          <button
            onClick={() => scrollToSection("about")}
            className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition active:scale-95"
          >
            Learn More
          </button>

        </div>

        {/* Contact Links */}
        <div className="flex flex-wrap justify-center gap-4 sm:gap-6 mt-16 animate-stagger">

          <a
            href="tel:+919315786260"
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-muted hover:bg-muted/80 transition hover:scale-105"
          >
            <Phone size={20} />
            <span className="text-sm font-medium">+91 9315786260</span>
          </a>

          <a
            href="mailto:prithvis3804@gmail.com"
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-muted hover:bg-muted/80 transition hover:scale-105"
          >
            <Mail size={20} />
            <span className="text-sm font-medium">Email</span>
          </a>

          <a
            href="https://linkedin.com/in/prithvi-singh-533a2129"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-muted hover:bg-muted/80 transition hover:scale-105"
          >
            <Linkedin size={20} />
            <span className="text-sm font-medium">LinkedIn</span>
          </a>

          <a
            href="https://github.com/Keys-3"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-muted hover:bg-muted/80 transition hover:scale-105"
          >
            <Github size={20} />
            <span className="text-sm font-medium">GitHub</span>
          </a>

          <a
            href="https://leetcode.com/u/b4R0PKPXUD/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-muted hover:bg-muted/80 transition hover:scale-105"
          >
            <LeetCode size={20} />
            <span className="text-sm font-medium">LeetCode</span>
          </a>

        </div>

      </div>
    </section>
  )
}