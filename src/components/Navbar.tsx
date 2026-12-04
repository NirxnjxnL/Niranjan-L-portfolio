"use client"

import * as React from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"

export default function Navbar() {
  const [open, setOpen] = React.useState(false)
  return (
    <nav className="fixed top-0 w-full z-50 bg-background/90 backdrop-blur-xl border-b border-border">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/#" className="text-xl font-bold tracking-tight" onClick={() => setOpen(false)}>Niranjan L.</Link>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link href="/#work" className="hover:text-accent transition-colors">Work</Link>
          <Link href="/#services" className="hover:text-accent transition-colors">Services</Link>
          <Link href="/#about" className="hover:text-accent transition-colors">About</Link>
          <Link href="/#contact" className="rounded-full bg-accent text-[#F6F3EC] px-5 py-3 hover:opacity-90 transition-opacity">Start a project</Link>
        </div>
        <button type="button" className="md:hidden p-2" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-border bg-background px-6 py-5 flex flex-col gap-5 text-base font-medium">
          <Link href="/#work" onClick={() => setOpen(false)}>Work</Link>
          <Link href="/#services" onClick={() => setOpen(false)}>Services</Link>
          <Link href="/#about" onClick={() => setOpen(false)}>About</Link>
          <Link href="/#contact" onClick={() => setOpen(false)} className="text-accent">Start a project</Link>
        </div>
      )}
    </nav>
  )
}
