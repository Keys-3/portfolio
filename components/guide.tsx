"use client"

import { useEffect, useState } from "react"
import { X, Map, ChevronDown, ChevronUp, MessageCircle } from "lucide-react"
import Trail, { stops, chapters, chapterIndex } from "./trail"

const tips: Record<string, string> = {
  home: "Scroll to walk with me, or choose a stop on the map.",
  about: "I’m studying computer science and building software at AlgoBorne.",
  experience: "Here’s what I worked on during my two internships.",
  projects: "Choose a village marker to visit its project.",
  skills: "I use React for interfaces and Node.js for APIs.",
  education: "I’m working toward my B.Tech in Computer Science.",
  achievements: "I’ve solved over 350 problems on LeetCode.",
  certificates: "Select a certificate to see it up close.",
  contact: "Have a project in mind? Tell me about it here.",
}

export function guideMessage(message: string) {
  window.dispatchEvent(new CustomEvent("portfolio-guide", { detail: message }))
}

export default function Guide({
  active,
  onStop,
}: {
  active: string
  onStop: (name: string) => void
}) {
  const [menu, setMenu] = useState(false)
  const [muted, setMuted] = useState(false)
  useEffect(() => {
    if (!menu) return
    function close(e: KeyboardEvent) {
      if (e.key === "Escape") setMenu(false)
    }
    window.addEventListener("keydown", close)
    return () => window.removeEventListener("keydown", close)
  }, [menu, active])
  useEffect(() => setMenu(false), [active])
  const [message, setMessage] = useState("")
  useEffect(() => {
    if (muted) return
    setMessage("")
    let dismiss: number
    function show(text: string) {
      clearTimeout(dismiss)
      setMessage(text)
      dismiss = window.setTimeout(() => setMessage(""), 5500)
    }
    const settle = window.setTimeout(() => {
      if (active !== "home") show(tips[active])
    }, 450)
    function onMessage(event: Event) {
      clearTimeout(settle)
      show((event as CustomEvent<string>).detail)
    }
    function onClick(event: MouseEvent) {
      if (!(event.target instanceof Element)) return
      const link = event.target.closest("a")
      if (link && !link.hash) {
        if (link.hasAttribute("download"))
          return show("Thanks for taking a look at my résumé!")
        if (link.protocol === "mailto:")
          return show("You can reach me at prithvis3804@gmail.com.")
        if (link.protocol === "tel:")
          return show("My number is +91 9315786260.")
        if (link.closest("#projects"))
          return show(
            link.hostname === "github.com"
              ? "Here’s the source code."
              : "You’re opening the live demo.",
          )
        show(
          "Opening " + (link.getAttribute("aria-label") || link.hostname) + "…",
        )
      }
      const button = event.target.closest("button")
      if (button?.matches(".toggle"))
        show(
          button.getAttribute("aria-expanded") === "true"
            ? "Menu closed."
            : "Pick a section to jump there.",
        )
      const section = button?.closest("section")?.id
      if (button?.dataset.filter)
        return show(
          button.dataset.filter === "All"
            ? "Back to the full collection."
            : "Here’s my work with " + button.dataset.filter + ".",
        )
      if (section === "projects" || section === "certificates") {
        show(
          button?.textContent?.includes("More")
            ? "Here are all my " + section + "."
            : "Back to my featured " + section + ".",
        )
      }
      if (
        section === "experience" ||
        event.target.closest("#certificates .h-48")
      )
        show("Press Escape to close the preview.")
    }
    window.addEventListener("portfolio-guide", onMessage)
    document.addEventListener("click", onClick, true)
    return () => {
      clearTimeout(settle)
      clearTimeout(dismiss)
      window.removeEventListener("portfolio-guide", onMessage)
      document.removeEventListener("click", onClick, true)
    }
  }, [active, muted])

  const names = stops
  const index = names.indexOf(active)
  const chapter = chapterIndex[index]
  return (
    <>
      <div className="backdrop">
        <Trail active={active} onStop={onStop} />
      </div>
      <aside className="atlas" aria-label="Portfolio map">
        <button
          className="mapKey"
          aria-expanded={menu}
          onClick={() => setMenu(!menu)}
        >
          <Map size={17} /> 0{chapter + 1} / 05　{chapters[chapter]}
        </button>
        <div role="status" hidden={menu}>
          {message && (
            <div className="speech" key={message}>
              <button
                onClick={() => {
                  setMuted(true)
                  setMessage("")
                }}
                aria-label="Mute guide"
                title="Mute guide"
              >
                <X size={16} />
              </button>
              {message}
            </div>
          )}
        </div>
        {menu && (
          <div className="guideMenu">
            <button aria-label="Close shortcuts" onClick={() => setMenu(false)}>
              <X size={18} />
            </button>
            <strong>Where to next?</strong>
            {names
              .filter((id) => id !== active)
              .map((id) => (
                <a key={id} href={"#" + id} onClick={() => setMenu(false)}>
                  {id==="home"?"Hero":id==="contact"?"Get in Touch":id} ↗
                </a>
              ))}
            <button
              onClick={() => {
                setMuted(!muted)
                setMessage("")
                setMenu(false)
              }}
            >
              {muted ? "Enable tips" : "Mute tips"}
            </button>
          </div>
        )}
        <div className="mapControls">
          <button
            aria-label="Show section tip"
            onClick={() => {
              if (muted) {
                setMuted(false)
                setMessage(tips[active])
              } else guideMessage(tips[active])
            }}
          >
            <MessageCircle size={18} />
          </button>
          {index > 0 && (
            <a href={"#" + names[index - 1]} aria-label="Previous destination">
              <ChevronUp />
            </a>
          )}
          {index < 8 && (
            <a href={"#" + names[index + 1]} aria-label="Next destination">
              <ChevronDown />
            </a>
          )}
        </div>
      </aside>
    </>
  )
}
