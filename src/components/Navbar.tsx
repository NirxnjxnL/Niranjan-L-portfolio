"use client"

import * as React from "react"
import Link from "next/link"
import { useTheme } from "next-themes"
import { Moon, Sun, Menu, X, ArrowLeft, ArrowUpRight } from "lucide-react"

interface NavbarProps {
  variant?: "portfolio" | "freelance"
}

const portfolioLinks = [
  { label: "Work", href: "/#work" },
  { label: "Assignments", href: "/design-assignments" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
]

const freelanceLinks = [
  { label: "Services", href: "/freelance#services" },
  { label: "Selected Work", href: "/freelance#freelance-work" },
  { label: "Process", href: "/freelance#process" },
  { label: "FAQ", href: "/freelance#faq" },
]

export default function Navbar({ variant = "portfolio" }: NavbarProps) {
  const { setTheme, resolvedTheme } = useTheme()
  const [mobileOpen, setMobileOpen] = React.useState(false)

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark")
  }

  const isFreelance = variant === "freelance"
  const links = isFreelance ? freelanceLinks : portfolioLinks

  return (
    <nav className="fixed top-0 w-full z-50 bg-background/85 backdrop-blur-md border-b border-border transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-4">
        {/* Typography-based Brand Identity */}
        <Link
          href={isFreelance ? "/freelance" : "/#"}
          className="text-lg md:text-xl font-bold tracking-[-0.03em] text-foreground hover:text-electric dark:hover:text-paper transition-colors"
        >
          Niranjan L.
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-7">
          <div className="flex items-center gap-7 text-sm font-medium text-muted-foreground">
            {links.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="hover:text-foreground transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3 pl-5 border-l border-border">
            {isFreelance ? (
              <>
                <Link
                  href="/"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors pr-1"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Portfolio</span>
                </Link>
                <a
                  href="/freelance#enquire"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-electric text-paper text-sm font-semibold hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </>
            ) : (
              <Link
                href="/freelance"
                className="text-sm font-medium text-muted-foreground hover:text-electric dark:hover:text-paper transition-colors px-2 py-1"
              >
                Freelance
              </Link>
            )}

            <button
              onClick={toggleTheme}
              className="relative flex items-center justify-center w-9 h-9 rounded-full border border-border hover:bg-secondary transition-colors text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label="Toggle theme"
            >
              <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            </button>
          </div>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2">
          {isFreelance ? (
            <a
              href="/freelance#enquire"
              className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-electric text-paper text-xs font-semibold"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          ) : (
            <Link
              href="/freelance"
              className="px-3 py-1.5 rounded-full border border-border text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Freelance
            </Link>
          )}

          <button
            onClick={toggleTheme}
            className="relative flex items-center justify-center w-9 h-9 rounded-full border border-border text-foreground"
            aria-label="Toggle theme"
          >
            <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          </button>

          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex items-center justify-center w-9 h-9 rounded-full border border-border text-foreground"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-background px-6 py-5 space-y-2">
          {links.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 text-base font-medium text-foreground hover:text-electric dark:hover:text-paper transition-colors border-b border-border/60"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href={isFreelance ? "/" : "/freelance"}
            onClick={() => setMobileOpen(false)}
            className="flex items-center justify-between py-2.5 text-base font-semibold text-electric dark:text-paper"
          >
            <span>{isFreelance ? "Main Portfolio" : "Freelance Studio"}</span>
            {isFreelance ? <ArrowLeft className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
          </Link>
        </div>
      )}
    </nav>
  )
}
