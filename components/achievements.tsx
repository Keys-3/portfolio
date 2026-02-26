"use client"

import { Award } from "lucide-react"
import { useScrollAnimation } from "@/hooks/useScrollAnimation"

export default function Achievements() {
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation({ threshold: 0.2 })
  const { ref: containerRef, isVisible: containerVisible } = useScrollAnimation({ threshold: 0.1 })
  const achievements = [
    {
      title: "SmartMines Development",
      organization: "Team Project",
      description:
        "Collaborated with a team of five in the development of SmartMines, contributing to innovative mining technology solutions",
      color: "from-amber-500/20 to-orange-600/20 border-amber-500/30",
    },
    {
      title: "Aztec Project",
      organization: "Team Project",
      description:
        "Collaborated with a team of four in the development of Aztec, building scalable web applications with modern technologies",
      color: "from-yellow-500/20 to-amber-600/20 border-yellow-500/30",
    },
  ]

  return (
    <section id="achievements" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-violet-600/5">
      <div className="max-w-6xl mx-auto">
        <h2
          ref={titleRef}
          className={`text-4xl font-bold mb-4 text-balance story-reveal bg-gradient-to-r from-foreground to-violet-400 bg-clip-text text-transparent ${titleVisible ? "animate-visible" : ""}`}
        >
          Achievements
        </h2>
        <p className={`text-lg text-muted-foreground mb-12 story-fadeIn ${titleVisible ? "animate-visible" : ""}`}>
          Milestones and collaborative successes
        </p>

        <div ref={containerRef} className={`grid md:grid-cols-2 gap-8 ${containerVisible ? "animate-stagger" : ""}`}>
          {achievements.map((achievement, index) => (
            <div key={index} className={`group relative p-8 rounded-lg border border-violet-400/40 hover:border-violet-400/60 hover:shadow-md hover:shadow-violet-500/20 transition-all duration-300 cursor-pointer overflow-hidden bg-gradient-to-br from-violet-500/10 to-indigo-600/10 hover:from-violet-500/20 hover:to-indigo-600/20 story-flow hover:scale-105`}>
              {/* Background Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="relative z-10 flex items-start gap-4">
                <Award className="w-8 h-8 text-violet-400 flex-shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-violet-400 transition-colors">{achievement.title}</h3>
                  <p className="text-sm font-medium text-violet-400/80 mb-2">{achievement.organization}</p>
                  <p className="text-muted-foreground group-hover:text-foreground transition-colors">{achievement.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
