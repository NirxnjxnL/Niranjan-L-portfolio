import type { Metadata } from "next"
import FreelancePageClient from "@/components/freelance/FreelancePageClient"

export const metadata: Metadata = {
  title: "Freelance Graphic Design | Niranjan L.",
  description:
    "Independent brand identity, packaging, poster, social media, and campaign design services by Niranjan L. in Bengaluru.",
  alternates: {
    canonical: "/freelance",
  },
  openGraph: {
    type: "website",
    url: "https://niranjan-l-portfolio.vercel.app/freelance",
    siteName: "Niranjan L.",
    title: "Freelance Graphic Design | Niranjan L.",
    description:
      "Independent brand identity, packaging, poster, social media, and campaign design services by Niranjan L. in Bengaluru.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Niranjan L. — Freelance Graphic & Brand Design",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Freelance Graphic Design | Niranjan L.",
    description:
      "Independent brand identity, packaging, poster, social media, and campaign design services by Niranjan L. in Bengaluru.",
    images: ["/og-image.png"],
  },
}

export default function FreelancePage() {
  return <FreelancePageClient />
}
