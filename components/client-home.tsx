"use client"

import { useState } from "react"
import Guide from "./guide"
import { useJourneyNavigation } from "@/hooks/useJourneyNavigation"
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
  useJourneyNavigation()
  const [active, setActive] = useState("home")

  return (
    <div className="journey">
      <Header active={active} />
      <Guide active={active} onStop={setActive} />
      <main>
        <Hero />
        <About />
        <WorkExperience />
        <Skills />
        <Education />
        <Projects />
        <Achievements />
        <Certificates />
        <Contact />
      </main>
    </div>
  )
}
