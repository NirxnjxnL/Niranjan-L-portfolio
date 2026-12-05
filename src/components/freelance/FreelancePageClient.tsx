import Link from "next/link"
import Image from "next/image"
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Mail,
  Phone,
  MapPin,
} from "lucide-react"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { categories } from "@/data/categories"
import FreelanceFaq from "@/components/freelance/FreelanceFaq"
import FreelanceEnquiryForm from "@/components/freelance/FreelanceEnquiryForm"

const services = [
  {
    index: "01",
    title: "Brand Identity",
    summary:
      "Distinctive visual identity systems built for recognition, clarity, and everyday consistency.",
    deliverables: "Logos & wordmarks, colour systems, typography pairing, brand guidelines",
  },
  {
    index: "02",
    title: "Packaging Design",
    summary:
      "Tactile product packaging that elevates shelf presence and communicates product character.",
    deliverables: "Label systems, retail boxes, container graphics, 3D presentation mockups",
  },
  {
    index: "03",
    title: "Posters & Visual Art",
    summary:
      "Expressive typographic compositions and key visuals crafted for print, events, and launches.",
    deliverables: "Promotional posters, event graphics, editorial display compositions",
  },
  {
    index: "04",
    title: "Social Media Design",
    summary:
      "Structured visual templates and creator assets designed for consistency across digital feeds.",
    deliverables: "Instagram carousels, festive creatives, YouTube thumbnail systems",
  },
  {
    index: "05",
    title: "Campaign Design",
    summary:
      "Cohesive multi-format visual campaigns connecting brand storytelling with clear messaging.",
    deliverables: "Seasonal campaign suites, product launch visuals, multi-channel adaptations",
  },
]

const processSteps = [
  {
    step: "01",
    title: "Discovery & Brief",
    description:
      "You submit a brief outlining your brand, deliverables, timeline, and references. We align on scope before starting.",
  },
  {
    step: "02",
    title: "Creative Direction",
    description:
      "I explore moodboards, typography, and colour directions grounded in your audience and positioning.",
  },
  {
    step: "03",
    title: "Design & Refinement",
    description:
      "The chosen direction is developed into complete visual assets with structured feedback and refinement rounds.",
  },
  {
    step: "04",
    title: "Final Delivery",
    description:
      "You receive organized print-ready, digital, and source files prepared cleanly for immediate rollout.",
  },
]

const faqs = [
  {
    question: "What is your current availability for freelance work?",
    answer:
      "Alongside my full-time role as a Graphic Designer, I take on a limited number of focused freelance commissions during evenings and weekends so every project gets thoughtful attention.",
  },
  {
    question: "Which types of projects are the best fit?",
    answer:
      "Brand identities for emerging businesses, product packaging & label systems, promotional posters, social media campaign graphics, and structured YouTube thumbnail systems.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "Focused deliverables like posters, social sets, or thumbnail systems usually take 1–2 weeks. Complete brand identity or packaging systems typically run 2–4 weeks depending on feedback turnaround.",
  },
  {
    question: "What do you need from me to begin?",
    answer:
      "A clear summary of your business, the deliverables you need, your timeline, estimated budget, and any visual references you admire. You can organize all of this in the Start a Project form below.",
  },
  {
    question: "How does pricing work?",
    answer:
      "Every project is scoped individually based on deliverables and complexity. After reviewing your brief, I share a transparent project quote, timeline, and milestone schedule before any work begins.",
  },
]

const featuredSlugs = [
  "lavender-lily",
  "proof-and-body",
  "le-miami",
  "mythili-miracle",
  "ipod-classic",
  "poster-explorations",
]

export default function FreelancePageClient() {
  // Reuse existing portfolio project metadata & assets directly
  const allProjects = categories.flatMap((c) => c.projects)
  const selectedProjects = featuredSlugs
    .map((slug) => allProjects.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar variant="freelance" />

      <main id="main-content" className="flex-1">
        {/* ================================================================= */}
        {/* 1. EDITORIAL HERO SECTION                                         */}
        {/* ================================================================= */}
        <section className="pt-28 pb-16 md:pt-36 md:pb-24 border-b border-border">
          <div className="max-w-7xl mx-auto px-6">
            {/* Availability Meta Bar */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 pb-6 mb-8 md:mb-12 border-b border-border">
              <div className="inline-flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-electric shrink-0" />
                <span className="text-[11px] lg:text-xs font-semibold uppercase tracking-[0.14em] text-foreground">
                  Available for Limited Freelance Projects &bull; Evenings &amp; Weekends
                </span>
              </div>

              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-[11px] lg:text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground hover:text-electric dark:hover:text-paper transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Main Career Portfolio</span>
              </Link>
            </div>

            {/* Balanced Editorial Display Headline */}
            <div className="max-w-6xl mb-10 md:mb-12">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.5rem] xl:text-[5rem] font-extrabold tracking-[-0.035em] leading-[1.06] text-foreground [text-wrap:balance]">
                Independent{" "}
                <span className="font-serif italic font-normal text-electric dark:text-paper dark:underline dark:decoration-electric dark:decoration-[3px] dark:underline-offset-[8px]">
                  considered
                </span>{" "}
                design <br className="hidden lg:block" />
                for brands, packaging &amp; campaigns.
              </h1>
            </div>

            {/* Asymmetric Intro + Collaboration Ledger */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start lg:items-end">
              <div className="lg:col-span-7 space-y-7">
                <p className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl">
                  I&apos;m <strong className="text-foreground font-semibold">Niranjan L.</strong>, a Bengaluru-based graphic designer. Alongside my full-time design role, I take on select independent projects—helping founders, retail brands, and creators shape memorable identities, packaging, and campaign visuals.
                </p>

                <div className="animate-hero-actions flex flex-col sm:flex-row sm:items-center gap-3.5 pt-1">
                  <a
                    href="#enquire"
                    className="group inline-flex items-center justify-center gap-2.5 bg-electric text-paper px-7 py-3.5 rounded-full text-sm font-semibold tracking-wide hover:opacity-90 transition-opacity"
                  >
                    <span>Start a Project</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>

                  <a
                    href="#freelance-work"
                    className="group inline-flex items-center justify-center gap-2.5 bg-transparent text-foreground px-7 py-3.5 rounded-full text-sm font-semibold border border-foreground/25 hover:border-foreground transition-colors"
                  >
                    <span>Explore Selected Work</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="p-6 rounded-2xl border border-border bg-card space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                      Collaboration Scope
                    </span>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-electric text-paper text-[11px] font-semibold">
                      Select Slots
                    </span>
                  </div>

                  <dl className="divide-y divide-border text-sm">
                    <div className="py-2.5 flex items-center justify-between gap-4">
                      <dt className="text-muted-foreground">Availability</dt>
                      <dd className="font-semibold text-foreground text-right">
                        Evenings &amp; Weekends
                      </dd>
                    </div>
                    <div className="py-2.5 flex items-center justify-between gap-4">
                      <dt className="text-muted-foreground">Typical Timeline</dt>
                      <dd className="font-semibold text-foreground text-right">
                        1&ndash;4 Weeks
                      </dd>
                    </div>
                    <div className="py-2.5 flex items-center justify-between gap-4">
                      <dt className="text-muted-foreground">Based In</dt>
                      <dd className="font-semibold text-foreground text-right">
                        Bengaluru (Remote Worldwide)
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 2. FREELANCE SERVICES SECTION                                     */}
        {/* ================================================================= */}
        <section id="services" className="py-20 md:py-28 border-b border-border">
          <div className="max-w-7xl mx-auto px-6">
            <div className="mb-12 md:mb-16 pb-8 border-b border-border flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-3 max-w-2xl">
                <span className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-electric dark:text-paper block">
                  01 &mdash; Capabilities
                </span>
                <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground">
                  Independent Design Services
                </h2>
                <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                  Focused creative execution across brand identity, packaging, print, and social storytelling.
                </p>
              </div>
              <a
                href="#enquire"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-electric dark:text-paper hover:underline shrink-0"
              >
                <span>Request a quote</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            <div className="divide-y divide-border border-b border-border">
              {services.map((service) => (
                <div
                  key={service.index}
                  className="py-7 md:py-9 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
                >
                  <div className="md:col-span-4 flex items-baseline gap-4">
                    <span className="text-xs font-mono font-semibold text-electric dark:text-paper">
                      {service.index}
                    </span>
                    <h3 className="text-xl md:text-2xl font-bold tracking-tight text-foreground">
                      {service.title}
                    </h3>
                  </div>

                  <p className="md:col-span-4 text-sm md:text-base text-muted-foreground leading-relaxed">
                    {service.summary}
                  </p>

                  <div className="md:col-span-4 text-xs md:text-sm text-foreground font-medium md:text-right leading-relaxed">
                    <span className="text-muted-foreground block md:hidden text-[11px] uppercase tracking-wider mb-1">
                      Deliverables
                    </span>
                    {service.deliverables}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 3. SELECTED RELEVANT PROJECTS                                     */}
        {/* ================================================================= */}
        <section id="freelance-work" className="py-20 md:py-28 border-b border-border">
          <div className="max-w-7xl mx-auto px-6">
            <div className="mb-12 md:mb-16 pb-8 border-b border-border flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-3 max-w-2xl">
                <span className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-electric dark:text-paper block">
                  02 &mdash; Selected Work
                </span>
                <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground">
                  Proof of Craft
                </h2>
                <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                  Client commissions, agency campaign creatives, and conceptual packaging &amp; advertising explorations from my portfolio.
                </p>
              </div>
              <Link
                href="/#work"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground hover:text-electric dark:hover:text-paper transition-colors shrink-0"
              >
                <span>View full archive</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {selectedProjects.map((project, idx) => (
                <Link
                  key={project.slug}
                  href={`/projects/${project.slug}`}
                  className="group flex flex-col rounded-2xl border border-border bg-card overflow-hidden hover:border-electric dark:hover:border-paper/45 transition-colors"
                >
                  <div className="relative w-full aspect-[4/3] bg-secondary border-b border-border overflow-hidden">
                    {project.image && (
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                    )}
                    <div className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-background/95 border border-border flex items-center justify-center text-foreground group-hover:bg-electric group-hover:text-paper group-hover:border-electric transition-colors">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-2.5">
                      <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                        <span className="font-mono text-electric dark:text-paper">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span>&bull;</span>
                        <span className="truncate">{project.tag}</span>
                      </div>
                      <h3 className="text-xl font-bold tracking-tight text-foreground group-hover:text-electric dark:group-hover:text-paper transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                        {project.description}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 4. COLLABORATION PROCESS                                          */}
        {/* ================================================================= */}
        <section id="process" className="py-20 md:py-28 border-b border-border bg-background">
          <div className="max-w-7xl mx-auto px-6">
            <div className="mb-12 md:mb-16 max-w-2xl space-y-3">
              <span className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-electric dark:text-paper block">
                03 &mdash; Process
              </span>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground">
                How We Work Together
              </h2>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                A structured, transparent workflow designed for clear milestones and dependable delivery.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {processSteps.map((item) => (
                <div
                  key={item.step}
                  className="p-6 md:p-7 rounded-2xl border border-border bg-background space-y-4"
                >
                  <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-full bg-electric text-paper text-xs font-mono font-semibold">
                    {item.step}
                  </span>
                  <h3 className="text-lg font-bold tracking-tight text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 5. FREQUENTLY ASKED QUESTIONS                                     */}
        {/* ================================================================= */}
        <section id="faq" className="py-20 md:py-28 border-b border-border">
          <div className="max-w-4xl mx-auto px-6">
            <div className="mb-12 space-y-3">
              <span className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-electric dark:text-paper block">
                04 &mdash; FAQ
              </span>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground">
                Common Questions
              </h2>
            </div>

            <FreelanceFaq items={faqs} />
          </div>
        </section>

        {/* ================================================================= */}
        {/* 6. START A PROJECT ENQUIRY & DIRECT CONTACT                       */}
        {/* ================================================================= */}
        <section id="enquire" className="py-20 md:py-28">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
              {/* Left Contact Column */}
              <div className="lg:col-span-5 space-y-8">
                <div className="space-y-4">
                  <span className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-electric dark:text-paper block">
                    05 &mdash; Start a Project
                  </span>
                  <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground [text-wrap:balance]">
                    Tell me about what you&apos;re building.
                  </h2>
                  <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                    Share your scope, timeline, and reference links using the enquiry form. I&apos;ll review your enquiry and get back to you as soon as possible.
                  </p>
                </div>

                {/* Direct Contact Details */}
                <div className="p-6 rounded-2xl border border-border bg-card space-y-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    Direct Contact
                  </p>
                  <div className="space-y-3 text-sm">
                    <a
                      href="mailto:niranjanl.design@gmail.com"
                      className="flex items-center gap-3 text-foreground hover:text-electric dark:hover:text-paper transition-colors font-medium"
                    >
                      <Mail className="w-4 h-4 text-electric dark:text-paper shrink-0" />
                      <span>niranjanl.design@gmail.com</span>
                    </a>
                    <a
                      href="tel:+918150922366"
                      className="flex items-center gap-3 text-foreground hover:text-electric dark:hover:text-paper transition-colors font-medium"
                    >
                      <Phone className="w-4 h-4 text-electric dark:text-paper shrink-0" />
                      <span>+91 81509 22366</span>
                    </a>
                    <div className="flex items-center gap-3 text-muted-foreground">
                      <MapPin className="w-4 h-4 shrink-0" />
                      <span>Bengaluru, Karnataka, India</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border flex flex-wrap items-center gap-4 text-xs font-semibold">
                    <a
                      href="https://www.behance.net/niranjanl3"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-foreground hover:text-electric dark:hover:text-paper transition-colors"
                    >
                      <span>Behance</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href="https://www.linkedin.com/in/niranjan-l-381b71394/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-foreground hover:text-electric dark:hover:text-paper transition-colors"
                    >
                      <span>LinkedIn</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                {/* Clear Link Back to Main Portfolio */}
                <div>
                  <Link
                    href="/"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-electric dark:hover:text-paper transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Return to Main Portfolio</span>
                  </Link>
                </div>
              </div>

              {/* Right Enquiry Form */}
              <div className="lg:col-span-7">
                <FreelanceEnquiryForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
