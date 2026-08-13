"use client"

import { Github, Linkedin, Mail, Phone, ArrowRight, X } from "lucide-react"
import * as Dialog from "@radix-ui/react-dialog"
import { useState } from "react"
import { LeetCode } from "@/components/icons/leetcode"
import { useParallax } from "@/hooks/useScrollAnimation"
import { useTypingEffect } from "@/hooks/useTypingEffect"

interface HeroProps {
  scrollToSection: (id: string) => void
}

export default function Hero({ scrollToSection }: HeroProps) {
  const [contactModalOpen, setContactModalOpen] = useState(false)
  const [contactModalType, setContactModalType] = useState<"phone" | "email" | null>(null)
  const { ref: parallaxRef, style: parallaxStyle } = useParallax(0.3)
  const typedHeading = useTypingEffect("Hi, I'm Prithvi Singh Tanwar", 50)
  const typedSubtitle = useTypingEffect("A passionate full-stack developer crafting beautiful, functional digital experiences with modern web technologies", 30)

  return (
    <section id="hero"
      ref={parallaxRef}
      className="relative py-20 sm:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden"
      style={{...parallaxStyle, zIndex: 10}}
    >
      {/* Decorative Images */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{zIndex: -1}}>
        <img src="/react.svg" alt="React" className="absolute top-[20%] left-[10%] w-16 h-16 object-contain opacity-10 grayscale animate-blob" style={{zIndex: -1}} aria-hidden="true" />
        <img src="/nodejs.svg" alt="Node" className="absolute bottom-[20%] right-[10%] w-14 h-14 object-contain opacity-10 grayscale animate-blob" style={{animationDelay: "2s", zIndex: -1}} aria-hidden="true" />
        <img src="/typescript.svg" alt="TypeScript" className="absolute top-[60%] left-[80%] w-12 h-12 object-contain opacity-10 grayscale animate-blob" style={{animationDelay: "1s", zIndex: -1}} aria-hidden="true" />
        <img src="/docker.svg" alt="Docker" className="absolute top-[80%] left-[20%] w-10 h-10 object-contain opacity-10 grayscale animate-blob" style={{animationDelay: "3s", zIndex: -1}} aria-hidden="true" />
        <img src="/python.svg" alt="Python" className="absolute top-[10%] left-[60%] w-14 h-14 object-contain opacity-10 grayscale animate-blob" style={{animationDelay: "5s", zIndex: -1}} aria-hidden="true" />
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
              href="/Prithvi_Resume.pdf"
              className="px-8 py-4 border-2 border-cyan-400/50 text-foreground rounded-lg font-semibold hover:border-cyan-400 hover:bg-cyan-500/15 transition-all hover:scale-105"
            >
              Download Resume
            </a>
          </div>

        </div>

        {/* Contact Links */}
        <div className="flex flex-wrap justify-center gap-4 sm:gap-6 mt-20 animate-stagger">

          <button
            onClick={() => {
              setContactModalType("phone")
              setContactModalOpen(true)
            }}
            className="group flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500/10 to-purple-600/10 border border-cyan-400/30 text-foreground hover:from-cyan-500/20 hover:to-purple-600/20 hover:border-cyan-400/60 transition-all hover:scale-105 hover:shadow-md hover:shadow-cyan-500/10"
          >
            <Phone size={20} className="text-cyan-400" />
            <span className="text-sm font-medium">Call Me</span>
          </button>

          <button
            onClick={() => {
              setContactModalType("email")
              setContactModalOpen(true)
            }}
            className="group flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500/10 to-purple-600/10 border border-cyan-400/30 text-foreground hover:from-cyan-500/20 hover:to-purple-600/20 hover:border-cyan-400/60 transition-all hover:scale-105 hover:shadow-md hover:shadow-cyan-500/10"
          >
            <Mail size={20} className="text-cyan-400" />
            <span className="text-sm font-medium">Email</span>
          </button>

          <a
            href="https://www.linkedin.com/in/prithvi-singh-533a21293/"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500/10 to-purple-600/10 border border-cyan-400/30 text-foreground hover:from-cyan-500/20 hover:to-purple-600/20 hover:border-cyan-400/60 transition-all hover:scale-105 hover:shadow-md hover:shadow-cyan-500/10"
          >
            <Linkedin size={20} className="text-cyan-400" />
            <span className="text-sm font-medium">LinkedIn</span>
          </a>

          <a
            href="https://github.com/Keys-3"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500/10 to-purple-600/10 border border-cyan-400/30 text-foreground hover:from-cyan-500/20 hover:to-purple-600/20 hover:border-cyan-400/60 transition-all hover:scale-105 hover:shadow-md hover:shadow-cyan-500/10"
          >
            <Github size={20} className="text-cyan-400" />
            <span className="text-sm font-medium">GitHub</span>
          </a>

          <a
            href="https://leetcode.com/u/Prithvi_singh3/"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500/10 to-purple-600/10 border border-cyan-400/30 text-foreground hover:from-cyan-500/20 hover:to-purple-600/20 hover:border-cyan-400/60 transition-all hover:scale-105 hover:shadow-md hover:shadow-cyan-500/10"
          >
            <LeetCode size={20} className="text-cyan-400" />
            <span className="text-sm font-medium">LeetCode</span>
          </a>

        </div>

      </div>

      <Dialog.Root open={contactModalOpen} onOpenChange={setContactModalOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 bg-black/50 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 z-50" />
          <Dialog.Content className="fixed left-[50%] top-[50%] translate-x-[-50%] translate-y-[-50%] bg-background rounded-lg p-6 shadow-lg max-w-sm w-[90vw] data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] z-50 border border-cyan-400/30 text-center">
            <Dialog.Title className="text-xl font-semibold mb-4 text-cyan-400">
              {contactModalType === "phone" ? "Phone Number" : "Email Address"}
            </Dialog.Title>
            <Dialog.Description className="sr-only">Contact Details</Dialog.Description>
            
            <div className="py-6 px-4 bg-muted/50 rounded-lg border border-border/60">
              <p className="text-lg font-medium text-foreground selection:bg-cyan-500/30">
                {contactModalType === "phone" ? "+91 9315786260" : "prithvis3804@gmail.com"}
              </p>
            </div>
            
            <Dialog.Close className="absolute top-4 right-4 p-1 hover:bg-muted rounded-full transition-colors text-muted-foreground hover:text-foreground">
              <X className="w-5 h-5" />
            </Dialog.Close>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  )
}
