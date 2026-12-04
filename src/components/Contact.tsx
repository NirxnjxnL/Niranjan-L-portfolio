"use client"

import { motion } from "framer-motion"
import { ArrowUpRight, Mail } from "lucide-react"

export default function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32 px-6 max-w-5xl mx-auto text-center">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
        <p className="text-accent uppercase tracking-[0.2em] text-sm font-semibold mb-5">Have a project in mind?</p>
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">Let&apos;s make something worth remembering.</h2>
        <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
          I take on a limited number of freelance collaborations alongside my design work. Tell me what you&apos;re building, your timeline and what kind of help you need.
        </p>
        <a href="mailto:niranjanl.design@gmail.com?subject=Freelance%20design%20enquiry&body=Hi%20Niranjan%2C%0A%0AMy%20project%3A%20%0ADeliverables%3A%20%0ATimeline%3A%20%0AEstimated%20budget%3A%20%0A%0AThanks%21" className="inline-flex items-center justify-center gap-3 rounded-full px-8 py-4 bg-accent text-[#F6F3EC] font-semibold hover:opacity-90 transition-opacity">
          <Mail size={18} aria-hidden="true" /> Start a project <ArrowUpRight size={18} aria-hidden="true" />
        </a>
        <p className="text-sm text-muted-foreground mt-6">Or email <a className="underline underline-offset-4 hover:text-foreground" href="mailto:niranjanl.design@gmail.com">niranjanl.design@gmail.com</a></p>
        <div className="flex justify-center gap-6 mt-10 text-sm font-medium">
          <a href="https://www.behance.net/niranjanl3" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">Behance ↗</a>
          <a href="https://www.linkedin.com/in/niranjan-l-381b71394/" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">LinkedIn ↗</a>
        </div>
      </motion.div>
    </section>
  )
}
