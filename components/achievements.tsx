"use client"

import { Award } from "lucide-react"
import { useScrollAnimation } from "@/hooks/useScrollAnimation"

export default function Achievements() {
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation({ threshold: 0.2 })
  const { ref: containerRef, isVisible: containerVisible } = useScrollAnimation({ threshold: 0.1 })
  const achievements = [
    {
      title: "LeetCode Problem Solver",
      organization: "LeetCode",
      description:
        "Solved 350+ problems on LeetCode covering arrays, graphs, dynamic programming, and trees.",
      color: "from-amber-500/20 to-orange-600/20 border-amber-500/30",
    },
    {
      title: "Hackathon Competitor",
      organization: "Various National Hackathons",
      description:
        "Participated in 15+ national hackathons, including Smart India Hackathon (SIH) and the SAP Hackathon, consistently reaching final evaluation rounds while coordinating with teammates and delivering technical presentations to industry judges.",
      color: "from-yellow-500/20 to-amber-600/20 border-yellow-500/30",
    },
  ]

  return (
    <section id="achievements" className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Decorative Images */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{zIndex: -1}}>
        <img src="/react.svg" alt="React" className="absolute top-[60%] left-[80%] w-12 h-12 object-contain opacity-10 grayscale animate-blob" style={{animationDelay: "1s", zIndex: -1}} aria-hidden="true" />
        <img src="/nodejs.svg" alt="Node" className="absolute top-[80%] left-[20%] w-10 h-10 object-contain opacity-10 grayscale animate-blob" style={{animationDelay: "3s", zIndex: -1}} aria-hidden="true" />
        <img src="/docker.svg" alt="Docker" className="absolute top-[10%] left-[60%] w-14 h-14 object-contain opacity-10 grayscale animate-blob" style={{animationDelay: "5s", zIndex: -1}} aria-hidden="true" />
        {/* Blended Tech Icons as Background Graphics */}
        <img src="/mongodb.svg" alt="MongoDB" className="absolute top-[20%] right-[10%] w-16 h-16 object-contain opacity-10 grayscale animate-blob" style={{zIndex: -1}} aria-hidden="true" />
        <img src="/graphql.svg" alt="GraphQL" className="absolute bottom-[20%] left-[10%] w-14 h-14 object-contain opacity-10 grayscale animate-blob" style={{animationDelay: "2s", zIndex: -1}} aria-hidden="true" />
      </div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        <h2
          ref={titleRef}
          className={`text-4xl font-bold mb-4 text-balance story-reveal bg-gradient-to-r from-foreground to-purple-400 bg-clip-text text-transparent ${titleVisible ? "animate-visible" : ""}`}
        >
          Achievements
        </h2>
        <p className={`text-lg text-muted-foreground mb-12 story-fadeIn ${titleVisible ? "animate-visible" : ""}`}>
          Milestones and collaborative successes
        </p>

        <div ref={containerRef} className={`grid md:grid-cols-2 gap-8 ${containerVisible ? "animate-stagger" : ""}`}>
          {achievements.map((achievement, index) => (
            <div key={index} className={`group relative p-8 rounded-lg border border-purple-400/40 hover:border-purple-400/60 hover:shadow-md hover:shadow-purple-500/20 transition-all duration-300 cursor-pointer overflow-hidden bg-gradient-to-br from-purple-500/10 to-cyan-600/10 hover:from-purple-500/20 hover:to-cyan-600/20 story-flow hover:scale-105`}>
              {/* Background Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="relative z-10 flex items-start gap-4">
                <Award className="w-8 h-8 text-purple-400 flex-shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-purple-400 transition-colors">{achievement.title}</h3>
                  <p className="text-sm font-medium text-purple-400/80 mb-2">{achievement.organization}</p>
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

