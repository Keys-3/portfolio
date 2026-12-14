"use client"

import { useState } from "react"
import { ArrowUpRight, Compass, Menu, X } from "lucide-react"

const links = [
  ["home", "Hero"],
  ["about", "About"],
  ["experience", "Experience"],
  ["skills", "Skills"],
  ["projects", "Projects"],
  ["achievements", "Achievements"],
  ["certificates", "Certificates"],
]

export default function Header({ active }: { active: string }) {
  const [open, setOpen] = useState(false)
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false)
      }}
    >
      <div
        className="frame bar"
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("a")) setOpen(false)
        }}
      >
        <a className="brand" href="#home">
          <Compass size={31} strokeWidth={2.6} />
          Prithvi
        </a>
        <nav className={open ? "expanded" : ""}>
          {links.map(([id,name]) => (
            <a
              key={name}
              href={"#" + id}
              aria-current={
                (active === "education" ? "skills" : active) === id ? "location" : undefined
              }
            >
              {name}
            </a>
          ))}
        </nav>
        <a className="talk" href="#contact" aria-current={active==="contact"?"location":undefined}>
          Get in Touch <ArrowUpRight size={17} />
        </a>
        <button
          className="toggle"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  )
}
