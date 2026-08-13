"use client"

import { CheckCircle, ExternalLink, X, ChevronDown, ChevronUp } from "lucide-react"
import Image from "next/image"
import { useState } from "react"
import * as Dialog from "@radix-ui/react-dialog"
import { useScrollAnimation } from "@/hooks/useScrollAnimation"

export default function Certificates() {
  const [selectedCert, setSelectedCert] = useState<string | null>(null)
  const [showAll, setShowAll] = useState(false)
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation({ threshold: 0.2 })
  const { ref: containerRef, isVisible: containerVisible } = useScrollAnimation({ threshold: 0.1 })
  const certificates = [
    {
      name: "GEN-AI CAMP",
      issuer: "AlgoUniversity",
      date: "08/13/2026",
      duration: "Mentorship & Camp",
      credentialId: "ALGO-GEN-AI",
      credentialUrl: "#",
      image: "/gen_ai_certificate.jpg",
    },
    {
      name: "AWS Academy Cloud Foundations",
      issuer: "AWS Academy",
      date: "07/18/2025",
      duration: "20 hours",
      credentialId: "GBXPGFRc",
      credentialUrl: "https://www.credly.com/go/GBXPGFRc",
      image:"/aws.png",
    },
    {
      name: "Deep Dive into Java with Oracle Academy",
      issuer: "Oracle Academy",
      date: "08/13/2025",
      duration: "Certificate of Attendance",
      credentialId: "ORACLE-JAVA-2025",
      credentialUrl: "#",
      image: "/Java.png",
    },
    {
      name: "Generative AI Literacy",
      issuer: "Nasscom - IT-ITeS SSC",
      date: "02/10/2025",
      duration: "Professional Development",
      credentialId: "25021074003",
      credentialUrl: "#",
      image: "/GenerativeAI.png",
    },
    {
      name: "MongoDB's Document Model",
      issuer: "MongoDB",
      date: "08/03/2025",
      duration: "36 hours",
      credentialId: "E8iRZSi6",
      credentialUrl: "https://www.credly.com/go/E8iRZSi6",
      image: "/MDBdocument.png",
    },
    {
      name: "Microsoft Hands-on Workshop on AI Agents",
      issuer: "Microsoft",
      date: "08/28/2025",
      duration: "Workshop Participation",
      credentialId: "MICROSOFT-AI-AGENTS",
      credentialUrl: "#",
      image:"MSworkshop.jpg",
    },
    {
      name: "BuildwithDelhi 2.0 - Top 40 Achievement",
      issuer: "HackWithIndia",
      date: "08/06/2025",
      duration: "Hackathon Achievement",
      credentialId: "HACKWITHINDIA-TOP40",
      credentialUrl: "#",
      image:"/Microsoft.jpg",
    },
    {
      name: "GitHub Copilot Workshop",
      issuer: "IEEE",
      date: "08/28/2025",
      duration: "Workshop Participation",
      credentialId: "IEEE",
      credentialUrl: "#",
      image:"Copilot.png",
    },
    {
      name: "Cloud Practitioner Workshop",
      issuer: "Aspire",
      date: "08/28/2025",
      duration: "Workshop Participation",
      credentialId: "AWS",
      credentialUrl: "#",
      image:"cloud.png",
    },
    {
      name: "AWS Academy Generative AI Founddations.",
      issuer: "AWS Academy",
      date: "11/26/2025",
      duration: "12 Hours",
      credentialId: "AWS",
      credentialUrl: "https://www.credly.com/go/GBXPGFRc",
      image:"AWS_AI.png",
    },
    {
      name: "Smart India Hackathon 2025 - Participant",
      issuer: "IPEC",
      date: "09/12/2025",
      duration: "24 Hours",
      credentialId: "SIH",
      credentialUrl: "#",
      image:"SIH.jpg",
    },
    {
      name: "MongoDB Specialized Courses Bundle",
      issuer: "MongoDB University",
      date: "08/03/2025",
      duration: "12 Courses Completed",
      credentialId: "MONGODB-BUNDLE",
      credentialUrl: "#",
      image: "/MDBbunddle.png",
      courses: [
        "Introduction to MongoDB",
        "Getting Started with MongoDB Atlas",
        "MongoDB CRUD Operations: Insert and Find",
        "MongoDB CRUD Operations: Replace and Delete",
        "MongoDB CRUD Operations: Modifying Query Results",
        "MongoDB Indexes",
        "MongoDB Aggregation",
        "MongoDB Data Modeling Intro",
        "MongoDB Transactions",
        "Connecting to a MongoDB Database",
        "MongoDB Atlas Search",
      ],
    },
  ]

  return (
    <section id="certificates" className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Decorative Images */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{zIndex: -1}}>
        <img src="/react.svg" alt="React" className="absolute top-[60%] left-[80%] w-12 h-12 object-contain opacity-10 grayscale animate-blob" style={{animationDelay: "1s", zIndex: -1}} aria-hidden="true" />
        <img src="/nodejs.svg" alt="Node" className="absolute top-[80%] left-[20%] w-10 h-10 object-contain opacity-10 grayscale animate-blob" style={{animationDelay: "3s", zIndex: -1}} aria-hidden="true" />
        <img src="/docker.svg" alt="Docker" className="absolute top-[10%] left-[60%] w-14 h-14 object-contain opacity-10 grayscale animate-blob" style={{animationDelay: "5s", zIndex: -1}} aria-hidden="true" />
        {/* Blended Tech Icons as Background Graphics */}
        <img src="/aws.svg" alt="AWS" className="absolute top-[20%] left-[10%] w-16 h-16 object-contain opacity-10 grayscale animate-blob" style={{zIndex: -1}} aria-hidden="true" />
        <img src="/react.svg" alt="React" className="absolute bottom-[20%] right-[10%] w-14 h-14 object-contain opacity-10 grayscale animate-blob" style={{animationDelay: "2s", zIndex: -1}} aria-hidden="true" />
      </div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        <h2
          ref={titleRef}
          className={`text-4xl font-bold mb-4 text-balance story-reveal bg-gradient-to-r from-foreground to-purple-400 bg-clip-text text-transparent ${titleVisible ? "animate-visible" : ""}`}
        >
          Certificates & Achievements
        </h2>
        <p className={`text-lg text-muted-foreground mb-12 story-fadeIn ${titleVisible ? "animate-visible" : ""}`}>
          Professional credentials and continuous learning milestones
        </p>

        <div ref={containerRef} className={`grid md:grid-cols-2 gap-6 ${containerVisible ? "animate-stagger" : ""}`}>
          {certificates.slice(0, showAll ? certificates.length : 4).map((cert, index) => (
            <div
              key={index}
              className="group relative bg-background rounded-lg overflow-hidden border border-purple-400/40 hover:border-purple-400/60 hover:shadow-md hover:shadow-purple-500/20 transition-all duration-300 cursor-pointer story-emerge hover:scale-105"
            >
              {/* Image Container */}
              <div
                className="relative h-48 w-full overflow-hidden bg-muted"
                onClick={() => setSelectedCert(cert.image || "/placeholder.svg")}
              >
                <Image
                  src={cert.image || "/placeholder.svg"}
                  alt={cert.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Content */}
              <div className="relative z-10 p-6">
                <div className="flex items-start gap-3 mb-4">
                  <div className="p-1.5 bg-violet-500/20 rounded-lg group-hover:bg-violet-500/30 transition-all">
                    <CheckCircle className="w-5 h-5 text-violet-400 group-hover:scale-110 transition-transform" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold group-hover:text-violet-400 transition-colors">{cert.name}</h3>
                    <p className="text-sm text-violet-400 font-medium">{cert.issuer}</p>
                  </div>
                </div>
                <div className="space-y-2 text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                  <p>📅 {cert.date}</p>
                  <p>⏱️ {cert.duration}</p>
                  {cert.credentialUrl !== "#" && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-violet-400 hover:text-violet-300 font-medium mt-2 group/link"
                    >
                      Verify Credential
                      <ExternalLink className="w-4 h-4 group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
                    </a>
                  )}
                </div>
                {cert.courses && (
                  <div className="mt-4 pt-4 border-t border-border/60">
                    <p className="text-xs font-semibold text-muted-foreground mb-2">📚 Courses Completed:</p>
                    <ul className="text-xs space-y-1">
                      {cert.courses.map((course, i) => (
                        <li key={i} className="text-muted-foreground hover:text-foreground transition-colors group/course">
                          <span className="group-hover/course:translate-x-1 transition-transform inline-block">✓</span> {course}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {certificates.length > 4 && (
          <div className="mt-12 flex justify-center">
            <button
              onClick={() => setShowAll(!showAll)}
              className="group flex items-center gap-2 px-6 py-3 bg-purple-500/10 hover:bg-purple-500/20 text-purple-400 rounded-full font-medium transition-all hover:scale-105 border border-purple-400/30 hover:border-purple-400/50"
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

      <Dialog.Root open={!!selectedCert} onOpenChange={(open) => !open && setSelectedCert(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 bg-black/50 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 z-50" />
          <Dialog.Content className="fixed left-[50%] top-[50%] translate-x-[-50%] translate-y-[-50%] bg-background rounded-lg p-6 shadow-lg max-w-4xl w-[90vw] max-h-[90vh] data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] z-50">
            <Dialog.Title className="sr-only">Certificate Viewer</Dialog.Title>
            <Dialog.Description className="sr-only">View the selected certificate.</Dialog.Description>
            <div className="relative w-full h-full flex items-center justify-center">
              {selectedCert && (
                <Image
                  src={selectedCert}
                  alt="Certificate"
                  width={800}
                  height={600}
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

