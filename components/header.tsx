"use client"

import { Menu, X, Rocket } from "lucide-react"

interface HeaderProps {
  scrollToSection: (id: string) => void
  mobileMenuOpen: boolean
  setMobileMenuOpen: (open: boolean) => void
}

export default function Header({
  scrollToSection,
  mobileMenuOpen,
  setMobileMenuOpen,
}: HeaderProps) {
  const navItems = [
    { label: "About", id: "about" },
    { label: "Education", id: "education" },
    { label: "Skills", id: "skills" },
    { label: "Achievements", id: "achievements" },
    { label: "Certificates", id: "certificates" },
    { label: "Projects", id: "projects" },
    { label: "Contact", id: "contact" },
  ]

  const handleNavClick = (id: string) => {
    scrollToSection(id)
    setMobileMenuOpen(false) // ✅ closes mobile menu after click
  }

  return (
    <header className="sticky top-0 z-50 backdrop-blur border-b border-cyan-500/20 transition-all hover:border-cyan-500/40 shadow-sm" style={{background: "linear-gradient(135deg, oklch(0.14 0.025 250) 0%, oklch(0.16 0.028 180) 25%, oklch(0.15 0.026 190) 50%, oklch(0.16 0.028 260) 75%, oklch(0.14 0.025 250) 100%)"}}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Bar */}
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <div onClick={() => handleNavClick("hero")} className="flex items-center gap-2 group cursor-pointer">
            <div className="p-2 bg-gradient-to-br from-cyan-500/20 to-purple-600/20 rounded-lg group-hover:from-cyan-500/30 group-hover:to-purple-600/30 transition-all group-hover:scale-105 group-hover:shadow-lg group-hover:shadow-cyan-500/20 border border-cyan-500/30">
              <Rocket className="w-5 h-5 text-cyan-500 group-hover:text-purple-400 group-hover:rotate-45 transition-all" />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent group-hover:from-purple-400 group-hover:to-cyan-500 transition-all">
              Portfolio
            </h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className="relative px-3 py-2 text-sm font-medium text-muted-foreground hover:text-cyan-400 transition-colors group"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-purple-500 group-hover:w-full transition-all duration-300" />
              </button>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-cyan-500/10 transition group"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? (
              <X size={24} className="group-hover:text-cyan-400 transition-colors" />
            ) : (
              <Menu size={24} className="group-hover:text-cyan-400 transition-colors" />
            )}
          </button>

        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden pb-4 space-y-2 animate-in slide-in-from-top-2 duration-200">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className="block w-full text-left px-4 py-2 text-sm font-medium text-muted-foreground hover:text-cyan-400 hover:bg-cyan-500/10 rounded transition-all group border-l-2 border-transparent hover:border-cyan-400"
              >
                {item.label}
              </button>
            ))}
          </nav>
        )}

      </div>
    </header>
  )
}