"use client"

import { Sparkles } from "lucide-react"
import { useScrollAnimation } from "@/hooks/useScrollAnimation"

export default function About() {
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation({ threshold: 0.2 })
  const { ref: contentRef, isVisible: contentVisible } = useScrollAnimation({ threshold: 0.2 })
  const { ref: skillsRef, isVisible: skillsVisible } = useScrollAnimation({ threshold: 0.2 })

  return (
    <section id="about" className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden" style={{background: "linear-gradient(180deg, oklch(0.22 0.12 260) 0%, oklch(0.23 0.11 275) 100%)", zIndex: 10}}>
      {/* Decorative Images */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{zIndex: 0}}>
        <img src="/python.svg" alt="Python" className="absolute top-8 left-8 w-28 h-28 object-contain opacity-48 blur-none hover:opacity-63 transition-opacity rounded-lg shadow-lg" style={{animation: 'rotatePulse 6s ease-in-out infinite', zIndex: 0}} title="Python" />
        <img src="/typescript.svg" alt="TypeScript" className="absolute bottom-8 right-8 w-24 h-24 object-contain opacity-45 blur-none hover:opacity-60 transition-opacity rounded-lg shadow-lg" style={{animation: 'wobble 5.5s ease-in-out infinite', zIndex: 0}} title="TypeScript" />
      </div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        <h2
          ref={titleRef}
          className={`text-4xl font-bold mb-4 text-balance story-reveal bg-gradient-to-r from-foreground to-cyan-400 bg-clip-text text-transparent ${titleVisible ? "animate-visible" : ""}`}
        >
          About Me
        </h2>
        <p className={`text-lg text-muted-foreground mb-12 story-fadeIn ${titleVisible ? "animate-visible" : ""}`}>
          Developer, Problem Solver, Tech Enthusiast
        </p>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div ref={contentRef} className={`space-y-6 story-slideIn ${contentVisible ? "animate-visible" : ""}`}>
            <p className="text-lg text-muted-foreground leading-relaxed hover:text-foreground transition-colors">
              To obtain a challenging position where I can utilize my skills in the given department and contribute to
              the growth of the organization while gaining professional experience.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              I possess versatile skills in project management, problem-solving, and collaboration. I bring a fresh
              perspective and strong commitment to quality and success, recognized for my adaptability and proactive
              approach in delivering effective solutions.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Based in Delhi, India, I'm passionate about building innovative web applications and collaborating with
              talented teams to create impactful digital solutions.
            </p>
          </div>

          <div ref={skillsRef} className={`group relative p-8 rounded-lg border-2 bg-gradient-to-br from-cyan-500/20 to-purple-600/20 border-cyan-400/50 hover:border-cyan-400 hover:shadow-lg hover:shadow-cyan-500/20 transition-all duration-300 story-scaleReveal ${skillsVisible ? "animate-visible" : ""}`}>
            <div className="absolute top-0 right-0 opacity-10 group-hover:opacity-20 transition-opacity">
              <Sparkles className="w-12 h-12" />
            </div>
            
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-6">
                <Sparkles className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform" />
                <h3 className="text-2xl font-semibold">Core Strengths</h3>
              </div>
              <div className="space-y-3">
                {[
                  "Problem-solving",
                  "Teamwork and collaboration",
                  "Critical thinking",
                  "Problem resolution",
                  "Flexible and adaptable",
                  "Calm under pressure",
                ].map((skill) => (
                  <div key={skill} className="flex items-center gap-3 group/item">
                    <div className="w-2 h-2 bg-blue-400 rounded-full group-hover/item:scale-150 transition-transform" />
                    <span className="text-foreground font-medium group-hover/item:text-blue-400 transition-colors">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-blue-500/0 to-indigo-600/0 group-hover:from-blue-500/10 group-hover:to-indigo-600/10 transition-all duration-300 pointer-events-none" />
          </div>
        </div>
      </div>
    </section>
  )
}
