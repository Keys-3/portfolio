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
    <header className="sticky top-0 z-50 bg-gradient-to-r from-background/95 via-background/92 to-background/95 backdrop-blur border-b border-blue-500/20 transition-all hover:border-blue-500/40 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Bar */}
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <div onClick={() => handleNavClick("hero")} className="flex items-center gap-2 group cursor-pointer">
            <div className="p-2 bg-gradient-to-br from-blue-500/20 to-indigo-600/20 rounded-lg group-hover:from-blue-500/30 group-hover:to-indigo-600/30 transition-all group-hover:scale-105 group-hover:shadow-lg group-hover:shadow-blue-500/20 border border-blue-500/30">
              <Rocket className="w-5 h-5 text-blue-500 group-hover:text-indigo-500 group-hover:rotate-45 transition-all" />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent group-hover:from-indigo-500 group-hover:to-blue-400 transition-all">
              Portfolio
            </h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className="relative px-3 py-2 text-sm font-medium text-muted-foreground hover:text-blue-400 transition-colors group"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-indigo-500 group-hover:w-full transition-all duration-300" />
              </button>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-blue-500/10 transition group"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? (
              <X size={24} className="group-hover:text-blue-400 transition-colors" />
            ) : (
              <Menu size={24} className="group-hover:text-blue-400 transition-colors" />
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
                className="block w-full text-left px-4 py-2 text-sm font-medium text-muted-foreground hover:text-blue-400 hover:bg-blue-500/10 rounded transition-all group border-l-2 border-transparent hover:border-blue-400"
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