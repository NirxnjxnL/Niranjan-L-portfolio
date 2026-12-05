import type { Metadata } from "next"
import { notFound } from "next/navigation"
import ProjectLayout from "@/components/ProjectLayout"
import { projectsData } from "@/data/projects"

type tParams = Promise<{ slug: string }>

function findProject(slug: string) {
  const normalized = slug === "ipod" ? "ipod-classic" : slug
  return projectsData.find((p) => p.slug === normalized)
}

export async function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }))
}

export async function generateMetadata(props: {
  params: tParams
}): Promise<Metadata> {
  const { slug } = await props.params
  const project = findProject(slug)

  if (!project) {
    return {
      title: "Project Not Found | Niranjan L.",
      robots: { index: false, follow: false },
    }
  }

  let rawDescription: string = project.subtitle
  if ("description" in project && typeof project.description === "string") {
    rawDescription = project.description
  } else if (
    "executiveSummary" in project &&
    typeof project.executiveSummary === "string"
  ) {
    rawDescription = project.executiveSummary
  } else if ("sections" in project && Array.isArray(project.sections)) {
    const firstParagraph = project.sections[0]?.content[0]
    if (typeof firstParagraph === "string") {
      rawDescription = firstParagraph.replace(/\*\*/g, "")
    }
  }

  const description = rawDescription.slice(0, 160)
  const ogImage =
    "heroImage" in project && typeof project.heroImage === "string" && project.heroImage
      ? project.heroImage
      : "/og-image.png"

  const canonicalPath = `/projects/${project.slug}`

  return {
    title: `${project.title} — ${project.subtitle} | Niranjan L.`,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: "article",
      url: `https://niranjan-l-portfolio.vercel.app${canonicalPath}`,
      siteName: "Niranjan L.",
      title: `${project.title} | Niranjan L.`,
      description,
      images: [{ url: ogImage, alt: project.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | Niranjan L.`,
      description,
      images: [ogImage],
    },
  }
}

export default async function ProjectPage(props: { params: tParams }) {
  const { slug } = await props.params
  const project = findProject(slug)

  if (!project) {
    notFound()
  }

  return <ProjectLayout slug={slug} />
}
