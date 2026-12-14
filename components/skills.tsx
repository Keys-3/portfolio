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
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation({
    threshold: 0.2,
  })
  const { ref: containerRef, isVisible: containerVisible } = useScrollAnimation(
    { threshold: 0.1 },
  )

  const skillCategories: SkillCategory[] = [
    {
      id: "programming",
      title: "Languages",
      icon: <Code2 className="w-6 h-6" />,
      skills: [
        "TypeScript",
        "JavaScript (ES6+)",
        "Python",
        "C",
        "C++",
        "SQL",
        "HTML5",
        "CSS3",
      ],
      color: "",
    },
    {
      id: "frontend",
      title: "Frontend",
      icon: <Zap className="w-6 h-6" />,
      skills: ["React.js", "Vite", "Tailwind CSS", "Responsive Web Design"],
      color: "",
    },
    {
      id: "backend",
      title: "Backend & APIs",
      icon: <Database className="w-6 h-6" />,
      skills: [
        "Node.js",
        "Express.js",
        "REST API Design",
        "JWT Authentication",
        "Supabase",
        "Firebase",
      ],
      color: "",
    },
    {
      id: "database",
      title: "Databases",
      icon: <Database className="w-6 h-6" />,
      skills: [
        "PostgreSQL",
        "Drizzle ORM",
        "MongoDB",
        "MySQL",
        "SQLite",
        "Firebase",
        "Database Design",
        "CRUD Operations",
      ],
      color: "",
    },
    {
      id: "cloud-devops",
      title: "DevOps & Version Control",
      icon: <Hammer className="w-6 h-6" />,
      skills: ["Git", "GitHub", "CI/CD", "Version Control"],
      color: "",
    },
    {
      id: "core-cs",
      title: "Core Concepts",
      icon: <Brain className="w-6 h-6" />,
      skills: ["Data Structures & Algorithms", "OOP", "System Design"],
      color: "",
    },
  ]

  return (
    <section
      id="skills"
      className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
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
          The languages, frameworks and tools I use across the stack.
        </p>

        <div
          ref={containerRef}
          className={`grid md:grid-cols-2 lg:grid-cols-3 gap-6 ${containerVisible ? "animate-stagger" : ""}`}
        >
          {skillCategories.map((category, i) => (
            <details key={category.id} className="checkpoint" open={i === 0}>
              <summary>
                {category.icon}
                <span>{category.title}</span>
                <small>0{i + 1}</small>
              </summary>
              <div>
                {category.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </details>
          ))}
        </div>

        {/* Stats Footer */}
        <div className="mt-16 grid grid-cols-3 md:grid-cols-5 gap-4 text-center">
          <div className="p-4 rounded-lg bg-muted/30 border border-border/60 hover:bg-muted/50 hover:border-primary/40 transition-all">
            <div className="text-2xl font-bold text-primary">
              {skillCategories.length}
            </div>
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
