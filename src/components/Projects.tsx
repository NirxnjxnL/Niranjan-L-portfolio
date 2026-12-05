import { ArrowUpRight } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { categories } from "@/data/categories"

export { categories }

export default function Projects() {
  return (
    <section id="work" className="py-24 px-6 max-w-7xl mx-auto space-y-32">
      {categories.map((category) => (
        <div key={category.title}>
          {category.title === "Design Assignments" ? (
            <Link href="/design-assignments" className="group flex flex-col md:flex-row md:items-center justify-between gap-6 p-8 rounded-3xl border border-border bg-card hover:border-electric dark:hover:border-paper/45 transition-colors">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 text-foreground group-hover:text-electric dark:group-hover:text-paper transition-colors">{category.title}</h2>
                <p className="text-muted-foreground text-lg max-w-2xl">{category.description}</p>
              </div>
              <div className="shrink-0 flex items-center gap-3 text-sm font-medium tracking-wide px-6 py-3 rounded-full border border-border bg-background text-foreground group-hover:border-electric group-hover:text-electric dark:group-hover:border-paper dark:group-hover:text-paper transition-colors shadow-sm">
                View Assignments
                <ArrowUpRight className="w-4 h-4" />
              </div>
            </Link>
          ) : (
            <div className="mb-16">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 text-foreground">{category.title}</h2>
              <p className="text-muted-foreground text-lg max-w-2xl">{category.description}</p>
            </div>
          )}

          {category.title !== "Design Assignments" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {category.projects.map((project, index) => (
                <Link href={`/projects/${project.slug}`} key={project.title} className="group cursor-pointer block transition-all duration-300 ease-out hover:-translate-y-1 rounded-2xl p-4 -m-4">
                  <div>
                    <div className="w-full aspect-[4/3] rounded-2xl mb-6 bg-secondary overflow-hidden relative border border-border flex items-center justify-center">
                      {project.image ? (
                        <Image src={project.image} alt={project.title} fill className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]" sizes="(max-width: 768px) 100vw, 50vw" priority={index < 2 && category.title === "Selected Work"} />
                      ) : (
                        <span className="text-muted-foreground font-medium uppercase tracking-widest text-sm">Coming Soon</span>
                      )}
                      <div className="absolute top-4 right-4 bg-background border border-border p-3 rounded-full opacity-0 group-hover:opacity-100 transition-all transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 shadow-sm z-10 text-foreground group-hover:text-electric dark:group-hover:text-paper">
                        <ArrowUpRight className="h-5 w-5" />
                      </div>
                    </div>

                    <div>
                      <p className="text-xs font-semibold tracking-wider text-muted-foreground mb-2 uppercase">{project.tag}</p>
                      <h3 className="text-2xl font-bold mb-3 text-foreground group-hover:text-electric dark:group-hover:text-paper transition-colors">{project.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {project.description}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      ))}
    </section>
  )
}
