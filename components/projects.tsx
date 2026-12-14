"use client"

import { ExternalLink, Github, ChevronDown, ChevronUp } from "lucide-react"
import { useScrollAnimation } from "@/hooks/useScrollAnimation"
import { useEffect, useState } from "react"

export default function Projects() {
  const [filter, setFilter] = useState("All")
  const [showAll, setShowAll] = useState(false)
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation({
    threshold: 0.2,
  })
  const { ref: containerRef, isVisible: containerVisible } = useScrollAnimation(
    { threshold: 0.1 },
  )
  useEffect(() => {
    let frame = 0
    function visit(event: Event) {
      const id = (event as CustomEvent<number>).detail
      setFilter("All")
      setShowAll(true)
      cancelAnimationFrame(frame)
      // Let the expanded grid and its ScrollTrigger measurements settle first.
      let passes = 3
      function reveal() {
        if (passes-- > 0) {
          frame = requestAnimationFrame(reveal)
          return
        }
        const card = document.getElementById("discovery-" + id)
        card?.focus({ preventScroll: true })
        card?.scrollIntoView({ block: "start" })
      }
      frame = requestAnimationFrame(reveal)
    }
    window.addEventListener("visit-project", visit)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("visit-project", visit)
    }
  }, [])
  const projects = [
    {
      title: "DarshanEase - Temple Booking Platform",
      description:
        "Built a full-stack temple-booking platform supporting 3 user roles, handling auth flows, booking logic, and group transactions for 50+ concurrent users.",
      technologies: ["React", "Vite", "Node.js", "MongoDB", "REST APIs", "JWT"],
      link: "https://darshan-ease-kappa.vercel.app/",
      github: "https://github.com/Keys-3/Darshan_Ease",
      image: "/darshanease.png",
      color: "from-orange-500/20 to-amber-600/20 border-orange-500/30",
    },
    {
      title: "HyGrow - Smart Hydroponic Farm Management Platform",
      description:
        "Cross-platform hydroponic farm management app with real-time monitoring across 6 sensor metrics streamed from ESP32 IoT devices.",
      technologies: ["React Native", "Node.js", "Firebase", "ESP32 IoT"],
      link: "https://hygrow-virid.vercel.app/dashboard",
      github: "https://github.com/Keys-3/HYGROW",
      image: "/hygrow.png",
      color: "from-green-500/20 to-emerald-600/20 border-green-500/30",
    },
    {
      title: "Aztec",
      description:
        "A responsive Next.js project using TypeScript for component logic and Tailwind CSS for layouts.",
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
        "A collaborative project exploring how to present banking services in a React interface.",
      technologies: ["React", "Node.js"],
      link: "https://modern-bank-gold.vercel.app/",
      github: "https://github.com/Keys-3/Modern_bank",
      image: "/modernbank.png",
      color: "from-red-500/20 to-rose-600/20 border-red-500/30",
    },
    {
      title: "React UI Playground",
      description:
        "A personal playground for experimenting with React layouts and Node.js features.",
      technologies: ["React", "Node.js"],
      link: "https://dummy-website.vercel.app/",
      github: "https://github.com/Keys-3/Dummy-website",
      image: "/dummy.png",
      color: "from-violet-500/20 to-purple-600/20 border-violet-500/30",
    },
  ]

  const matches = projects.filter(
    (p) => filter === "All" || p.technologies.includes(filter),
  )
  return (
    <section
      id="projects"
      className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto relative z-10">
        <h2
          ref={titleRef}
          className={`text-4xl font-bold mb-4 text-balance story-reveal bg-gradient-to-r from-foreground to-cyan-400 bg-clip-text text-transparent ${titleVisible ? "animate-visible" : ""}`}
        >
          Featured Projects
        </h2>
        <p
          className={`text-lg text-muted-foreground mb-12 story-fadeIn ${titleVisible ? "animate-visible" : ""}`}
        >
          Explore live demos and source code, from group bookings to real-time
          sensor dashboards.
        </p>

        <div className="filters">
          {["All", "React", "Node.js", "TypeScript", "MongoDB", "Firebase"].map(
            (tag) => (
              <button
                key={tag}
                data-filter={tag}
                aria-pressed={filter === tag}
                onClick={() => {
                  setFilter(tag)
                  setShowAll(false)
                }}
              >
                {tag}
              </button>
            ),
          )}
        </div>
        <div
          key={filter}
          ref={containerRef}
          className={`grid md:grid-cols-2 gap-8 ${containerVisible ? "animate-stagger" : ""}`}
        >
          {matches.slice(0, showAll ? matches.length : 4).map((project) => (
            <div
              key={project.title}
              id={"discovery-" + projects.indexOf(project)}
              tabIndex={-1}
              className={`group relative bg-background rounded-lg overflow-hidden border border-cyan-400/40 hover:border-cyan-400/60 hover:shadow-md hover:shadow-cyan-500/20 transition-all duration-300 story-scaleReveal hover:scale-105`}
            >
              {/* Image Container */}
              <div className="relative aspect-video bg-muted-foreground/10 overflow-hidden border-b border-border/60">
                <img
                  loading="lazy"
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Content */}
              <div className="relative z-10 p-6">
                <h3 className="text-xl font-semibold mb-2 group-hover:text-cyan-400 transition-colors">
                  <small>Stop {projects.indexOf(project) + 1}</small>
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                  {project.description}
                </p>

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
                    <ExternalLink
                      size={16}
                      className="group-hover/btn:translate-x-1 transition-transform"
                    />
                    View Live
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-muted/50 text-foreground rounded-lg hover:bg-blue-500/10 border border-blue-400/30 hover:border-blue-400/50 transition-all hover:scale-105 text-sm font-medium group/btn"
                  >
                    <Github
                      size={16}
                      className="group-hover/btn:translate-x-1 transition-transform"
                    />
                    Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {matches.length > 4 && (
          <div className="mt-12 flex justify-center">
            <button
              onClick={() => setShowAll(!showAll)}
              className="group flex items-center gap-2 px-6 py-3 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 rounded-full font-medium transition-all hover:scale-105 border border-cyan-400/30 hover:border-cyan-400/50"
            >
              {showAll ? "View Less" : "View More"}
              {showAll ? (
                <ChevronUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
              ) : (
                <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
