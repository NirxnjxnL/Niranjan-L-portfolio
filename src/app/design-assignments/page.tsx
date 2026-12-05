import type { Metadata } from "next"
import DesignAssignmentsClient from "@/components/DesignAssignmentsClient"

export const metadata: Metadata = {
  title: "Design Assignments | Niranjan L.",
  description:
    "Branding, packaging, and enterprise communication design assignments by Niranjan L. — Gnani.ai, Table Space, BoxUp Luxury Gifting, and PROOF & BODY.",
  alternates: {
    canonical: "/design-assignments",
  },
  openGraph: {
    type: "website",
    url: "https://niranjan-l-portfolio.vercel.app/design-assignments",
    siteName: "Niranjan L.",
    title: "Design Assignments | Niranjan L.",
    description:
      "Branding, packaging, and enterprise communication design assignments by Niranjan L.",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Design Assignments | Niranjan L.",
    description:
      "Branding, packaging, and enterprise communication design assignments by Niranjan L.",
    images: ["/og-image.png"],
  },
}

export default function DesignAssignmentsPage() {
  return <DesignAssignmentsClient />
}
