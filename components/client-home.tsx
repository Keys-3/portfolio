"use client"

import { useState } from "react"
import Header from "@/components/header"
import Hero from "@/components/hero"
import About from "@/components/about"
import Education from "@/components/education"
import WorkExperience from "@/components/work-experience"
import Achievements from "@/components/achievements"
import Certificates from "@/components/certificates"
import Skills from "@/components/skills"
import Projects from "@/components/projects"
import Contact from "@/components/contact"


export function ClientHome() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: "smooth" })
    setMobileMenuOpen(false)
  }

  return (
    <div className="min-h-screen bg-background text-foreground relative z-10">
      
      {/* Global Decorative Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[10%] left-[5%] w-96 h-96 bg-cyan-500/15 rounded-full mix-blend-screen filter blur-3xl opacity-60 animate-blob" />
        <div className="absolute top-[40%] right-[5%] w-96 h-96 bg-purple-500/15 rounded-full mix-blend-screen filter blur-3xl opacity-50 animate-blob animation-delay-2000" />
        <div className="absolute bottom-[10%] left-[20%] w-96 h-96 bg-fuchsia-500/15 rounded-full mix-blend-screen filter blur-3xl opacity-55 animate-blob animation-delay-4000" />
        
        {/* Subtle Modern Grid Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_70%,transparent_100%)] opacity-30 pointer-events-none" />
      </div>

      <Header scrollToSection={scrollToSection} mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />

      <main className="relative z-10">
        <Hero scrollToSection={scrollToSection} />
        <About />
        <Education />
        <WorkExperience />
        <Skills />
        <Projects />
        <Achievements />
        <Certificates />
        <Contact />
      </main>
    </div>
  )
}
