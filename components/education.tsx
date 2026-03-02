"use client"

import { GraduationCap } from "lucide-react"
import { useScrollAnimation } from "@/hooks/useScrollAnimation"

export default function Education() {
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation({ threshold: 0.2 })
  const { ref: containerRef, isVisible: containerVisible } = useScrollAnimation({ threshold: 0.1 })

  const education = [
    {
      degree: "Bachelor of Technology in Computer Science",
      institution: "Inderprastha Engineering College",
      year: "2023 - 2027",
      details: "Pursuing BTech in Computer Science with focus on web development and software engineering",
    },
  ]

  return (
    <section id="education" className="py-20 px-4 sm:px-6 lg:px-8" style={{background: "linear-gradient(180deg, oklch(0.15 0.026 190) 0%, oklch(0.17 0.028 220) 100%)"}}>
      <div className="max-w-6xl mx-auto">
        <h2
          ref={titleRef}
          className={`text-4xl font-bold mb-4 text-balance story-reveal bg-gradient-to-r from-foreground to-cyan-400 bg-clip-text text-transparent ${titleVisible ? "animate-visible" : ""}`}
        >
          Education
        </h2>
        <p className={`text-lg text-muted-foreground mb-12 story-fadeIn ${titleVisible ? "animate-visible" : ""}`}>
          Building the foundation for excellence
        </p>

        <div ref={containerRef} className={`space-y-8 ${containerVisible ? "animate-stagger" : ""}`}>
          {education.map((edu, index) => (
            <div
              key={index}
              className="group relative bg-background rounded-lg p-8 border border-cyan-400/40 hover:border-cyan-400/60 hover:shadow-md hover:shadow-cyan-500/20 transition-all duration-300 overflow-hidden bg-gradient-to-br from-cyan-500/10 to-purple-600/10 hover:from-cyan-500/20 hover:to-purple-600/20 story-scaleReveal hover:scale-105"
            >
              {/* Background Gradient */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="relative z-10">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                  <div className="flex items-start gap-4">
                    <GraduationCap className="w-8 h-8 text-cyan-400 flex-shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                    <div>
                      <h3 className="text-2xl font-semibold text-foreground">{edu.degree}</h3>
                      <p className="text-lg text-cyan-400 font-medium">{edu.institution}</p>
                    </div>
                  </div>
                  <span className="px-4 py-2 bg-cyan-500/20 text-cyan-400 text-sm font-semibold rounded-lg whitespace-nowrap">
                    {edu.year}
                  </span>
                </div>
                <p className="text-muted-foreground leading-relaxed">{edu.details}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
