import { ArrowRight, Download } from "lucide-react"

export default function Hero() {
  return (
    <section className="relative min-h-[88vh] flex items-center justify-center pt-24 pb-16 border-b border-border overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground mb-7">
          Bengaluru, India &mdash; Brand &amp; Graphic Designer
        </p>

        <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-[-0.03em] leading-[1.08] mb-7 text-foreground [text-wrap:balance]">
          Designing brands with{" "}
          <span className="font-serif italic font-normal text-electric dark:text-paper dark:underline dark:decoration-electric dark:decoration-[3px] dark:underline-offset-[8px]">
            purpose
          </span>
          , clarity, and personality.
        </h1>

        <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
          I&apos;m <strong className="text-foreground font-semibold">Niranjan L.</strong>, a Brand &amp; Graphic Designer based in Bengaluru, creating visual identities, packaging, and digital communication that help businesses communicate with clarity and purpose.
        </p>

        <div className="animate-hero-actions flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#work"
            className="group flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full font-semibold text-sm hover:opacity-90 transition-opacity w-full sm:w-auto justify-center"
          >
            <span>View Work</span>
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="/Niranjan_L_Graphic_Designer_Resume.pdf?v=2"
            download="Niranjan_L_Graphic_Designer_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-transparent text-foreground px-8 py-4 rounded-full font-semibold text-sm hover:border-foreground transition-colors border border-foreground/25 w-full sm:w-auto justify-center"
          >
            <Download className="h-4 w-4" />
            <span>Download Resume</span>
          </a>
        </div>
      </div>
    </section>
  )
}
