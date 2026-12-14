"use client"

import { Socials } from "./hero"
import { guideMessage } from "./guide"
import { useState } from "react"
import { Send, Heart, CheckCircle2, AlertCircle } from "lucide-react"
import { useScrollAnimation } from "@/hooks/useScrollAnimation"

export default function Contact() {
  const [formStatus, setFormStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle")
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation({
    threshold: 0.2,
  })
  const { ref: containerRef, isVisible: containerVisible } =
    useScrollAnimation<HTMLFormElement>({ threshold: 0.1 })

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setFormStatus("loading")
    guideMessage("Sending your message…")
    const form = e.currentTarget
    const formData = new FormData(form)

    try {
      const response = await fetch(
        "https://formsubmit.co/ajax/prithvis3804@gmail.com",
        {
          method: "POST",
          body: formData,
          headers: {
            Accept: "application/json",
          },
        },
      )
      if (response.ok) {
        setFormStatus("success")
        guideMessage("Thanks for getting in touch!")
        form.reset()
        setTimeout(() => setFormStatus("idle"), 5000)
      } else {
        setFormStatus("error")
        guideMessage("Sending failed. Try emailing me directly.")
        setTimeout(() => setFormStatus("idle"), 5000)
      }
    } catch (error) {
      setFormStatus("error")
      guideMessage("Sending failed. Try emailing me directly.")
      setTimeout(() => setFormStatus("idle"), 5000)
    }
  }

  return (
    <section
      id="contact"
      className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2
            ref={titleRef}
            className={`text-4xl font-bold mb-4 text-balance story-reveal bg-gradient-to-r from-foreground to-cyan-400 bg-clip-text text-transparent ${titleVisible ? "animate-visible" : ""}`}
          >
            Get In Touch
          </h2>
          <p
            className={`text-lg text-muted-foreground max-w-2xl mx-auto story-fadeIn ${titleVisible ? "animate-visible" : ""}`}
          >
            I'm always interested in hearing about new projects and
            opportunities. Let's connect!
          </p>
        </div>

        <form
          ref={containerRef}
          onSubmit={handleSubmit}
          className={`max-w-2xl mx-auto p-8 bg-gradient-to-br from-cyan-500/10 to-purple-600/10 rounded-lg border border-cyan-400/40 shadow-lg space-y-6 ${containerVisible ? "animate-stagger" : ""}`}
        >
          {/* Honeypot for spam protection */}
          <input type="text" name="_honey" style={{ display: "none" }} />
          {/* Disable captcha */}
          <input type="hidden" name="_captcha" value="false" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 story-emerge">
            <div className="space-y-2">
              <label
                htmlFor="name"
                className="text-sm font-medium text-cyan-400"
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                className="w-full bg-background border border-cyan-400/30 rounded-lg px-4 py-3 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-colors text-foreground"
                placeholder="John Doe"
              />
            </div>
            <div className="space-y-2">
              <label
                htmlFor="email"
                className="text-sm font-medium text-cyan-400"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                className="w-full bg-background border border-cyan-400/30 rounded-lg px-4 py-3 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-colors text-foreground"
                placeholder="john@example.com"
              />
            </div>
          </div>

          <div
            className="space-y-2 story-emerge"
            style={{ animationDelay: "100ms" }}
          >
            <label
              htmlFor="subject"
              className="text-sm font-medium text-cyan-400"
            >
              Subject
            </label>
            <input
              type="text"
              id="subject"
              name="_subject"
              required
              className="w-full bg-background border border-cyan-400/30 rounded-lg px-4 py-3 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-colors text-foreground"
              placeholder="Project Inquiry"
            />
          </div>

          <div
            className="space-y-2 story-emerge"
            style={{ animationDelay: "200ms" }}
          >
            <label
              htmlFor="message"
              className="text-sm font-medium text-cyan-400"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              className="w-full bg-background border border-cyan-400/30 rounded-lg px-4 py-3 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-colors resize-none text-foreground"
              placeholder="Hello, I'd like to talk about..."
            ></textarea>
          </div>

          <div className="story-emerge" style={{ animationDelay: "300ms" }}>
            <button
              type="submit"
              disabled={formStatus === "loading" || formStatus === "success"}
              className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-cyan-500 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/30 transition-all hover:scale-[1.02] disabled:opacity-70 disabled:hover:scale-100"
            >
              {formStatus === "loading" ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : formStatus === "success" ? (
                <>
                  <CheckCircle2 className="w-5 h-5" />
                  Message Sent!
                </>
              ) : formStatus === "error" ? (
                <>
                  <AlertCircle className="w-5 h-5" />
                  Error Sending
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  Send Message
                </>
              )}
            </button>
            {formStatus === "success" && (
              <p className="text-green-400 text-sm text-center mt-4 font-medium">
                Thank you! Your message has been sent successfully.
              </p>
            )}
            {formStatus === "error" && (
              <p className="text-red-400 text-sm text-center mt-4 font-medium">
                Oops! Something went wrong. Please try again later.
              </p>
            )}
          </div>
        </form>

        {/* Footer CTA */}
        <div className="mt-16 text-center">
          <div className="p-8 bg-gradient-to-r from-cyan-500/20 to-purple-600/20 rounded-lg border border-cyan-400/40 hover:border-cyan-400/60 transition-all hover:shadow-md hover:shadow-cyan-500/20">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Heart className="w-5 h-5 text-cyan-400" />
              <p className="text-lg font-semibold">Open for Opportunities</p>
              <Heart className="w-5 h-5 text-cyan-400" />
            </div>
            <p className="text-muted-foreground">
              Available for freelance work, internships, and full-time
              positions. Let's build something amazing together!
            </p>
          </div>
        </div>

        <div className="text-center mt-12 pt-8 border-t border-border/60">
          <p className="text-muted-foreground">
            Email me at{" "}
            <a href="mailto:prithvis3804@gmail.com">prithvis3804@gmail.com</a>{" "}
            or call <a href="tel:+919315786260">+91 9315786260</a>
            <br />© {new Date().getFullYear()} Prithvi Singh Tanwar. All rights
            reserved.
          </p>
        </div>
      </div>
      <footer>
        Thanks for walking with me.
        <Socials />
        <a href="#home">Return to base camp ↑</a>
      </footer>
    </section>
  )
}
