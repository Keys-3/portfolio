"use client"

import { Briefcase, CheckCircle, ExternalLink, X } from "lucide-react"
import Image from "next/image"
import { useState } from "react"
import * as Dialog from "@radix-ui/react-dialog"
import { useScrollAnimation } from "@/hooks/useScrollAnimation"

export default function WorkExperience() {
  const [selectedLetter, setSelectedLetter] = useState<string | null>(null)
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation({ threshold: 0.2 })
  const { ref: containerRef, isVisible: containerVisible } = useScrollAnimation({ threshold: 0.1 })

  const experiences = [
    {
      role: "Full Stack Development Intern",
      company: "AlgoBorne",
      duration: "Jul 2026 - Present",
      location: "Remote",
      stack: "Next.js 15, React 19, TypeScript, Tailwind CSS, Zustand, PostgreSQL, Drizzle ORM, Docker, Git",
      points: [
        "Contributing to AlgoMS, a multi-tenant HRMS + RMS + Project Delivery SaaS, building UI screens and a custom component library with Next.js 15, React 19, and Tailwind CSS on a 5-member team.",
        "Working on a PostgreSQL/Drizzle backend secured with row-level security for tenant isolation, contributing to 27 API route handlers gated across 11 toggleable feature modules."
      ],
      letterImage: "/algoborne_offer_letter.jpg",
      letterLabel: "View Offer Letter"
    },
    {
      role: "Full Stack Development Intern",
      company: "Cognifyz IT Solutions Pvt. Ltd.",
      duration: "Jun 2026 - Jul 2026",
      location: "Remote",
      stack: "React.js, JavaScript (ES6+), Git, Agile Workflows",
      points: [
        "Collaborated with senior developers on live client projects for 2 months, contributing production-ready code to both front-end and back-end systems in a fast-paced, production-grade environment.",
        "Developed reusable React components adopted across 3+ internal projects, standardizing UI patterns and reducing feature delivery time by approximately 25% through structured code reviews and team feedback."
      ],
      letterImage: "/cognifyz_certificate.jpg",
      letterLabel: "View Completion Certificate"
    }
  ]

  return (
    <section id="experience" className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Decorative Images */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{zIndex: -1}}>
        <img src="/react.svg" alt="React" className="absolute top-[60%] left-[80%] w-12 h-12 object-contain opacity-10 grayscale animate-blob" style={{animationDelay: "1s", zIndex: -1}} aria-hidden="true" />
        <img src="/nodejs.svg" alt="Node" className="absolute top-[80%] left-[20%] w-10 h-10 object-contain opacity-10 grayscale animate-blob" style={{animationDelay: "3s", zIndex: -1}} aria-hidden="true" />
        <img src="/docker.svg" alt="Docker" className="absolute top-[10%] left-[60%] w-14 h-14 object-contain opacity-10 grayscale animate-blob" style={{animationDelay: "5s", zIndex: -1}} aria-hidden="true" />
        {/* Blended Tech Icons as Background Graphics */}
        <img src="/typescript.svg" alt="TypeScript" className="absolute top-[30%] left-[15%] w-16 h-16 object-contain opacity-10 grayscale animate-blob" style={{zIndex: -1}} aria-hidden="true" />
      </div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        <h2
          ref={titleRef}
          className={`text-4xl font-bold mb-4 text-balance story-reveal bg-gradient-to-r from-foreground to-blue-400 bg-clip-text text-transparent ${titleVisible ? "animate-visible" : ""}`}
        >
          Work Experience
        </h2>
        <p className={`text-lg text-muted-foreground mb-12 story-fadeIn ${titleVisible ? "animate-visible" : ""}`}>
          Professional journey and industry contributions
        </p>

        <div ref={containerRef} className={`space-y-8 ${containerVisible ? "animate-stagger" : ""}`}>
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="group relative bg-background rounded-lg p-8 border border-blue-400/40 hover:border-blue-400/60 hover:shadow-md hover:shadow-blue-500/20 transition-all duration-300 overflow-hidden bg-gradient-to-br from-blue-500/10 to-indigo-600/10 hover:from-blue-500/20 hover:to-indigo-600/20 story-scaleReveal hover:scale-[1.02]"
            >
              {/* Background Gradient */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="relative z-10">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                  <div className="flex items-start gap-4">
                    <Briefcase className="w-8 h-8 text-blue-400 flex-shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                    <div>
                      <h3 className="text-2xl font-semibold text-foreground">{exp.role}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <p className="text-lg text-blue-400 font-medium">{exp.company}</p>
                        <span className="text-muted-foreground">•</span>
                        <p className="text-muted-foreground">{exp.location}</p>
                      </div>
                    </div>
                  </div>
                  <span className="px-4 py-2 bg-blue-500/20 text-blue-400 text-sm font-semibold rounded-lg whitespace-nowrap h-fit">
                    {exp.duration}
                  </span>
                </div>

                <div className="mb-4">
                  <p className="text-sm font-medium text-blue-300/80 mb-2">Tech Stack:</p>
                  <p className="text-muted-foreground text-sm">{exp.stack}</p>
                </div>
                
                <ul className="space-y-3 mb-6">
                  {exp.points.map((point, i) => (
                    <li key={i} className="flex items-start gap-3 text-muted-foreground hover:text-foreground transition-colors group/point">
                      <CheckCircle className="w-5 h-5 text-blue-400/70 mt-0.5 flex-shrink-0 group-hover/point:text-blue-400 transition-colors" />
                      <span className="leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>

                {exp.letterImage && (
                  <button
                    onClick={() => setSelectedLetter(exp.letterImage)}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 hover:text-blue-300 rounded-lg text-sm font-medium transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    {exp.letterLabel}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <Dialog.Root open={!!selectedLetter} onOpenChange={(open) => !open && setSelectedLetter(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 bg-black/50 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 z-50" />
          <Dialog.Content className="fixed left-[50%] top-[50%] translate-x-[-50%] translate-y-[-50%] bg-background rounded-lg p-6 shadow-lg max-w-4xl w-[90vw] max-h-[90vh] data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] z-50">
            <Dialog.Title className="sr-only">Document Viewer</Dialog.Title>
            <Dialog.Description className="sr-only">View the selected document.</Dialog.Description>
            <div className="relative w-full h-full flex items-center justify-center">
              {selectedLetter && (
                <Image
                  src={selectedLetter}
                  alt="Letter"
                  width={800}
                  height={1000}
                  className="max-w-full max-h-[80vh] w-auto h-auto object-contain"
                />
              )}
            </div>
            <Dialog.Close className="absolute top-4 right-4 p-1 hover:bg-muted rounded-full transition-colors">
              <X className="w-6 h-6" />
            </Dialog.Close>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  )
}

