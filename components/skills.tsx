"use client"

import { Code2, Database, Hammer, Brain, Zap } from "lucide-react"
import { useScrollAnimation } from "@/hooks/useScrollAnimation"

interface SkillCategory {
  id: string
  title: string
  icon: React.ReactNode
  skills: string[]
  color: string
}

export default function Skills() {
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation({ threshold: 0.2 })
  const { ref: containerRef, isVisible: containerVisible } = useScrollAnimation({ threshold: 0.1 })

  const skillCategories: SkillCategory[] = [
    {
      id: "programming",
      title: "Programming Languages",
      icon: <Code2 className="w-6 h-6" />,
      skills: ["C", "Python"],
      color: "",
    },
    {
      id: "core-cs",
      title: "Core CS",
      icon: <Brain className="w-6 h-6" />,
      skills: ["DSA", "OS", "Problem Solving", "Debugging", "DBMS"],
      color: "",
    },
    {
      id: "frontend",
      title: "Frontend",
      icon: <Zap className="w-6 h-6" />,
      skills: ["React.js", "Next.js", "HTML5", "Tailwind CSS"],
      color: "",
    },
    {
      id: "database",
      title: "Database",
      icon: <Database className="w-6 h-6" />,
      skills: ["MySQL"],
      color: "",
    },
    {
      id: "tools",
      title: "Tools & Version Control",
      icon: <Hammer className="w-6 h-6" />,
      skills: ["Git", "GitHub"],
      color: "",
    },
  ]

  return (
    <section id="skills" className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden" style={{background: "linear-gradient(180deg, oklch(0.25 0.10 285) 0%, oklch(0.24 0.09 270) 100%)", zIndex: 10}}>
      {/* Decorative Images */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{zIndex: 0}}>
        <img src="/javascript.svg" alt="Frontend" className="absolute top-8 left-8 w-28 h-28 object-contain opacity-50 blur-none hover:opacity-65 transition-opacity rounded-lg shadow-lg" style={{animation: 'tilt 6.5s ease-in-out infinite', zIndex: 0}} title="Frontend" />
        <img src="/nodejs.svg" alt="Backend" className="absolute bottom-8 right-8 w-32 h-32 object-contain opacity-48 blur-none hover:opacity-63 transition-opacity rounded-lg shadow-lg" style={{animation: 'rotatePulse 6s ease-in-out infinite', zIndex: 0}} title="Backend" />
      </div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        <h2
          ref={titleRef}
          className={`text-4xl font-bold mb-4 text-balance story-reveal bg-gradient-to-r from-foreground to-cyan-400 bg-clip-text text-transparent ${titleVisible ? "animate-visible" : ""}`}
        >
          Skills & Expertise
        </h2>
        <p
          className={`text-lg text-muted-foreground mb-12 story-fadeIn ${titleVisible ? "animate-visible" : ""}`}
        >
          Crafted through learning, projects, and continuous problem-solving
        </p>

        <div
          ref={containerRef}
          className={`grid md:grid-cols-2 lg:grid-cols-3 gap-6 ${containerVisible ? "animate-stagger" : ""}`}
        >
          {skillCategories.map((category) => (
            <div
              key={category.id}
              className={`group relative p-6 rounded-lg border border-cyan-400/40 bg-gradient-to-br from-cyan-500/10 to-purple-600/10 hover:from-cyan-500/20 hover:to-purple-600/20 hover:border-cyan-400/60 transition-all duration-300 hover:shadow-md hover:shadow-cyan-500/20 cursor-pointer overflow-hidden story-emerge`}
            >
              {/* Background Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Content */}
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                  <div className="text-cyan-400 group-hover:scale-110 transition-transform">
                    {category.icon}
                  </div>
                  <h3 className="text-xl font-bold">{category.title}</h3>
                </div>

                {/* Skills Tags */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 text-sm font-medium bg-cyan-500/20 text-cyan-300 rounded-full hover:bg-cyan-500/30 transition-colors border border-cyan-400/40"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Footer */}
        <div className="mt-16 grid grid-cols-3 md:grid-cols-5 gap-4 text-center">
          <div className="p-4 rounded-lg bg-muted/30 border border-border/60 hover:bg-muted/50 hover:border-primary/40 transition-all">
            <div className="text-2xl font-bold text-primary">5</div>
            <p className="text-sm text-muted-foreground">Categories</p>
          </div>
          <div className="p-4 rounded-lg bg-muted/30 border border-border/60 hover:bg-muted/50 hover:border-primary/40 transition-all">
            <div className="text-2xl font-bold text-primary">15+</div>
            <p className="text-sm text-muted-foreground">Technologies</p>
          </div>
          <div className="p-4 rounded-lg bg-muted/30 border border-border/60 hover:bg-muted/50 hover:border-primary/40 transition-all">
            <div className="text-2xl font-bold text-primary">2</div>
            <p className="text-sm text-muted-foreground">Languages</p>
          </div>
          <div className="p-4 rounded-lg bg-muted/30 border border-border/60 hover:bg-muted/50 hover:border-primary/40 transition-all hidden md:block">
            <div className="text-2xl font-bold text-primary">5</div>
            <p className="text-sm text-muted-foreground">CS Fundamentals</p>
          </div>
          <div className="p-4 rounded-lg bg-muted/30 border border-border/60 hover:bg-muted/50 hover:border-primary/40 transition-all hidden md:block">
            <div className="text-2xl font-bold text-primary">∞</div>
            <p className="text-sm text-muted-foreground">Growth Mindset</p>
          </div>
        </div>
      </div>
    </section>
  )
}
