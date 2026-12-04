import { ArrowUpRight, Layers3, Megaphone, Palette } from "lucide-react"

const services = [
  {
    icon: Palette,
    number: "01",
    title: "Brand identity",
    description: "Thoughtful logos, visual identities, colour systems and brand applications for emerging businesses.",
    deliverables: "Identity systems / Brand guidelines / Packaging",
  },
  {
    icon: Megaphone,
    number: "02",
    title: "Campaign & social",
    description: "Eye-catching social creatives, posters, campaign graphics and content that feels unmistakably yours.",
    deliverables: "Social posts / Carousels / Posters & flyers",
  },
  {
    icon: Layers3,
    number: "03",
    title: "Digital design",
    description: "Clear, polished digital visuals for brands launching something new or refining their presence.",
    deliverables: "Digital assets / Presentation graphics / Visual concepts",
  },
]

export default function Services() {
  return (
    <section id="services" className="px-6 py-24 md:py-32 bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent mb-4">What I can help with</p>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight">Design services.</h2>
          </div>
          <p className="text-muted-foreground max-w-md leading-relaxed">Available for a limited number of freelance projects. Every collaboration starts with a clear brief, scope and quotation.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {services.map(({ icon: Icon, ...service }) => (
            <article key={service.number} className="group border border-border bg-background rounded-3xl p-7 md:p-8 flex flex-col min-h-[340px] transition-transform hover:-translate-y-1">
              <div className="flex items-center justify-between mb-12">
                <span className="text-sm text-muted-foreground font-medium">{service.number} / 03</span>
                <Icon className="w-6 h-6 text-accent" aria-hidden="true" />
              </div>
              <h3 className="text-2xl font-bold tracking-tight mb-3">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed mb-8">{service.description}</p>
              <div className="mt-auto pt-5 border-t border-border text-sm text-muted-foreground">{service.deliverables}</div>
            </article>
          ))}
        </div>
        <a href="mailto:niranjanl.design@gmail.com?subject=Freelance%20project%20enquiry" className="inline-flex items-center gap-2 mt-10 font-semibold text-accent hover:underline underline-offset-4">
          Discuss a project <ArrowUpRight size={18} aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}
