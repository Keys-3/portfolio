"use client"

import { CheckCircle, ExternalLink, X } from "lucide-react"
import Image from "next/image"
import { useState } from "react"
import * as Dialog from "@radix-ui/react-dialog"
import { useScrollAnimation } from "@/hooks/useScrollAnimation"

export default function Certificates() {
  const [selectedCert, setSelectedCert] = useState<string | null>(null)
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation({ threshold: 0.2 })
  const { ref: containerRef, isVisible: containerVisible } = useScrollAnimation({ threshold: 0.1 })
  const certificates = [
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
    <section id="certificates" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <h2
          ref={titleRef}
          className={`text-4xl font-bold mb-12 text-balance scroll-fade-in ${titleVisible ? "animate-visible" : ""}`}
        >
          Certificates & Achievements
        </h2>

        <div ref={containerRef} className={`grid md:grid-cols-2 gap-6 ${containerVisible ? "animate-stagger" : ""}`}>
          {certificates.map((cert, index) => (
            <div
              key={index}
              className="bg-background rounded-lg overflow-hidden border border-border hover:border-primary/50 transition-colors group"
            >
              <div
                className="relative h-48 w-full overflow-hidden bg-muted cursor-pointer"
                onClick={() => setSelectedCert(cert.image || "/placeholder.svg")}
              >
                <Image
                  src={cert.image || "/placeholder.svg"}
                  alt={cert.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              <div className="p-6">
                <div className="flex items-start gap-3 mb-4">
                  <CheckCircle className="w-6 h-6 text-primary mt-0.5" />
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold">{cert.name}</h3>
                    <p className="text-sm text-primary font-medium">{cert.issuer}</p>
                  </div>
                </div>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p>Date: {cert.date}</p>
                  <p>Duration: {cert.duration}</p>
                  {cert.credentialUrl !== "#" && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-primary hover:underline mt-2"
                    >
                      Verify Credential <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
                {cert.courses && (
                  <div className="mt-4 pt-4 border-t border-border">
                    <p className="text-xs font-semibold text-muted-foreground mb-2">Courses Completed:</p>
                    <ul className="text-xs space-y-1">
                      {cert.courses.map((course, i) => (
                        <li key={i} className="text-muted-foreground">
                          • {course}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <Dialog.Root open={!!selectedCert} onOpenChange={(open) => !open && setSelectedCert(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 bg-black/50 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 z-50" />
          <Dialog.Content className="fixed left-[50%] top-[50%] translate-x-[-50%] translate-y-[-50%] bg-background rounded-lg p-6 shadow-lg max-w-4xl w-[90vw] max-h-[90vh] data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] z-50">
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
