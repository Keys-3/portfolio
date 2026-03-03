"use client"

import { useState } from "react"
import Header from "@/components/header"
import Hero from "@/components/hero"
import About from "@/components/about"
import Education from "@/components/education"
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
      <Header scrollToSection={scrollToSection} mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />

      <main>
        <Hero scrollToSection={scrollToSection} />
        <About />
        <Education />
        <Skills />
        <Achievements />
        <Certificates />
        
        <Projects />
        <Contact />
      </main>
    </div>
  )
}
