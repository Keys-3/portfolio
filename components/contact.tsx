"use client"

import { Mail, Phone, Linkedin, Github, Send, Heart } from "lucide-react"
import { useScrollAnimation } from "@/hooks/useScrollAnimation"

export default function Contact() {
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation({ threshold: 0.2 })
  const { ref: containerRef, isVisible: containerVisible } = useScrollAnimation({ threshold: 0.1 })
  const contactInfo = {
    email: "prithvis3804@gmail.com",
    phone: "+91 9315786260",
    phoneLink: "+919315786260",
    linkedin: "https://linkedin.com/in/prithvi-singh-533a2129",
    github: "https://github.com/Keys-3",
  }

  const contacts = [
    {
      icon: Mail,
      title: "Email",
      value: contactInfo.email,
      link: `mailto:${contactInfo.email}`,
      color: "from-red-500/20 to-pink-600/20 border-red-500/30 hover:text-red-600 dark:hover:text-red-400",
    },
    {
      icon: Phone,
      title: "Phone",
      value: contactInfo.phone,
      link: `tel:${contactInfo.phoneLink}`,
      color: "from-green-500/20 to-emerald-600/20 border-green-500/30 hover:text-green-600 dark:hover:text-green-400",
    },
    {
      icon: Linkedin,
      title: "LinkedIn",
      value: "linkedin.com/in/prithvi-singh",
      link: contactInfo.linkedin,
      external: true,
      color: "from-blue-500/20 to-cyan-600/20 border-blue-500/30 hover:text-blue-600 dark:hover:text-blue-400",
    },
    {
      icon: Github,
      title: "GitHub",
      value: "github.com/Keys-3",
      link: contactInfo.github,
      external: true,
      color: "from-gray-600/20 to-slate-700/20 border-gray-600/30 dark:from-gray-400/20 dark:to-slate-500/20 dark:border-gray-400/30 hover:text-gray-600 dark:hover:text-gray-300",
    },
  ]

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8" style={{background: "linear-gradient(180deg, oklch(0.16 0.027 220) 0%, oklch(0.14 0.025 250) 100%)"}}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2
            ref={titleRef}
            className={`text-4xl font-bold mb-4 text-balance story-reveal bg-gradient-to-r from-foreground to-cyan-400 bg-clip-text text-transparent ${titleVisible ? "animate-visible" : ""}`}
          >
            Get In Touch
          </h2>
          <p className={`text-lg text-muted-foreground max-w-2xl mx-auto story-fadeIn ${titleVisible ? "animate-visible" : ""}`}>
            I'm always interested in hearing about new projects and opportunities. Let's connect!
          </p>
        </div>

        <div ref={containerRef} className={`grid md:grid-cols-2 gap-8 max-w-3xl mx-auto ${containerVisible ? "animate-stagger" : ""}`}>
          {contacts.map((contact) => {
            const IconComponent = contact.icon
            return (
              <a
                key={contact.title}
                href={contact.link}
                {...(contact.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className={`group relative p-8 bg-gradient-to-br from-cyan-500/10 to-purple-600/10 rounded-lg border border-cyan-400/40 hover:from-cyan-500/20 hover:to-purple-600/20 hover:border-cyan-400/60 hover:shadow-md hover:shadow-cyan-500/20 transition-all duration-300 cursor-pointer overflow-hidden story-emerge hover:scale-105`}
              >
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300" />
                
                {/* Content */}
                <div className="relative z-10">
                  <IconComponent className="w-8 h-8 text-cyan-400 mb-4 group-hover:scale-110 group-hover:rotate-12 transition-transform" />
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-cyan-400 transition-colors">{contact.title}</h3>
                  <p className="text-muted-foreground group-hover:text-foreground transition-colors break-all">{contact.value}</p>
                </div>

                {/* Arrow Icon */}
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Send className="w-5 h-5 text-cyan-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </div>
              </a>
            )
          })}
        </div>

        {/* Footer CTA */}
        <div className="mt-16 text-center">
          <div className="p-8 bg-gradient-to-r from-cyan-500/20 to-purple-600/20 rounded-lg border border-cyan-400/40 hover:border-cyan-400/60 transition-all hover:shadow-md hover:shadow-cyan-500/20">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Heart className="w-5 h-5 text-cyan-400" />
              <p className="text-lg font-semibold">Open for Opportunities</p>
              <Heart className="w-5 h-5 text-cyan-400" />
            </div>
            <p className="text-muted-foreground">
              Available for freelance work, internships, and full-time positions. Let's build something amazing together!
            </p>
          </div>
        </div>

        <div className="text-center mt-12 pt-8 border-t border-border/60">
          <p className="text-muted-foreground">© 2025 Prithvi Singh Tanwar. All rights reserved.</p>
        </div>
      </div>
    </section>
  )
}
