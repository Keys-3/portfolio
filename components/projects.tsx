"use client"

import { ExternalLink, Github } from "lucide-react"
import { useScrollAnimation } from "@/hooks/useScrollAnimation"

export default function Projects() {
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation({ threshold: 0.2 })
  const { ref: containerRef, isVisible: containerVisible } = useScrollAnimation({ threshold: 0.1 })
  const projects = [
    {
      title: "Aztec",
      description:
        "A modern web application built with cutting-edge technologies. Showcasing full-stack development capabilities with responsive design and smooth user experience.",
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      link: "https://aztec-six.vercel.app",
      github: "https://github.com/Keys-3/Aztec",
      image: "/Aztec.png",
      color: "from-indigo-500/20 to-blue-600/20 border-indigo-500/30",
    },
    {
      title: "SmartMines",
      description:
        "An innovative mining technology solution developed collaboratively. Features real-time data visualization and intelligent analytics for mining operations.",
      technologies: ["Next.js", "React", "Node.js", "MongoDB"],
      link: "https://smartmine.vercel.app/",
      github: "https://github.com/Keys-3/smartmine",
      image: "/smartmine.png",
      color: "from-emerald-500/20 to-teal-600/20 border-emerald-500/30",
    },
    {
      title: "ModernBank",
      description:
        "An innovative banking frontend solution developed collaboratively. Features frontend design and looks for banking operations.",
      technologies: ["React", "Node.js"],
      link: "https://modern-bank-gold.vercel.app/",
      github: "https://github.com/Keys-3/Modern_bank",
      image: "/modernbank.png",
      color: "from-red-500/20 to-rose-600/20 border-red-500/30",
    },
    {
      title: "Dummy_Webpage",
      description:
        "A frontend design developed by self. Features new react and node features that explores the frameworks in detail .",
      technologies: ["React", "Node.js"],
      link: "https://dummy-website.vercel.app/",
      github: "https://github.com/Keys-3/Dummy-website",
      image: "/dummy.png",
      color: "from-violet-500/20 to-purple-600/20 border-violet-500/30",
    },
  ]

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8" style={{background: "linear-gradient(180deg, oklch(0.17 0.028 290) 0%, oklch(0.16 0.027 220) 100%)"}}>
      <div className="max-w-6xl mx-auto">
        <h2
          ref={titleRef}
          className={`text-4xl font-bold mb-4 text-balance story-reveal bg-gradient-to-r from-foreground to-cyan-400 bg-clip-text text-transparent ${titleVisible ? "animate-visible" : ""}`}
        >
          Featured Projects
        </h2>
        <p className={`text-lg text-muted-foreground mb-12 story-fadeIn ${titleVisible ? "animate-visible" : ""}`}>
          Showcasing innovation and technical excellence
        </p>

        <div
          ref={containerRef}
          className={`grid md:grid-cols-2 gap-8 ${containerVisible ? "animate-stagger" : ""}`}
        >
          {projects.map((project, index) => (
            <div
              key={index}
              className={`group relative bg-background rounded-lg overflow-hidden border border-cyan-400/40 hover:border-cyan-400/60 hover:shadow-md hover:shadow-cyan-500/20 transition-all duration-300 cursor-pointer story-scaleReveal hover:scale-105`}
            >
              {/* Image Container */}
              <div className="relative aspect-video bg-muted-foreground/10 overflow-hidden border-b border-border/60">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Content */}
              <div className="relative z-10 p-6">
                <h3 className="text-xl font-semibold mb-2 group-hover:text-cyan-400 transition-colors">{project.title}</h3>
                <p className="text-muted-foreground mb-4 text-sm leading-relaxed">{project.description}</p>

                {/* Tech Stack Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech) => (
                    <span 
                      key={tech} 
                      className="px-3 py-1 bg-cyan-500/20 text-cyan-300 text-xs font-medium rounded-full border border-cyan-400/40 group-hover:border-cyan-400/60 group-hover:bg-cyan-500/30 transition-all"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg hover:shadow-lg hover:shadow-blue-500/30 transition-all hover:scale-105 text-sm font-medium group/btn"
                  >
                    <ExternalLink size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                    View Live
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-muted/50 text-foreground rounded-lg hover:bg-blue-500/10 border border-blue-400/30 hover:border-blue-400/50 transition-all hover:scale-105 text-sm font-medium group/btn"
                  >
                    <Github size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                    Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
