"use client"

import { motion } from "framer-motion"
import { ArrowRight, Download } from "lucide-react"

export default function Hero() {
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center pt-28 pb-24 px-6 overflow-hidden">
      <div className="absolute -z-10 top-20 right-[-10rem] w-[28rem] h-[28rem] rounded-full bg-accent/5 blur-3xl pointer-events-none" />
      <div className="max-w-5xl mx-auto text-center">
        <p className="uppercase tracking-[0.23em] text-sm font-semibold text-accent mb-7">Niranjan L. / Independent graphic designer</p>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-[-0.055em] leading-[1.04] mb-8">
          Design with <span className="text-accent">purpose.</span><br />Made to stand out.
        </h1>
        <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.15 }} className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-10">
          I&apos;m a graphic designer based in Bengaluru. I craft visual identities, packaging and digital creatives with personality, clarity and a strong idea behind every detail.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3 }} className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <a href="#work" className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground px-8 py-4 font-semibold hover:opacity-90 transition-opacity w-full sm:w-auto">Explore work <ArrowRight size={18} aria-hidden="true" /></a>
          <a href="#contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-accent text-[#F6F3EC] px-8 py-4 font-semibold hover:opacity-90 transition-opacity w-full sm:w-auto">Start a project <ArrowRight size={18} aria-hidden="true" /></a>
          <a href="/Niranjan_L_Graphic_Designer_Resume.pdf" download className="inline-flex items-center justify-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors px-4 py-3"><Download size={16} aria-hidden="true" /> Resume</a>
        </motion.div>
      </div>
    </section>
  )
}
