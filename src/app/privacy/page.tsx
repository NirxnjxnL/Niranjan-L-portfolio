import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, ExternalLink } from "lucide-react"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"

export const metadata: Metadata = {
  title: "Privacy Notice | Niranjan L.",
  description:
    "How freelance enquiry details are processed through Formspree on behalf of Niranjan L.",
  alternates: {
    canonical: "/privacy",
  },
  openGraph: {
    type: "website",
    url: "https://niranjan-l-portfolio.vercel.app/privacy",
    siteName: "Niranjan L.",
    title: "Privacy Notice | Niranjan L.",
    description:
      "How freelance enquiry details are processed through Formspree on behalf of Niranjan L.",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
}

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar variant="freelance" />

      <main id="main-content" className="flex-1 pt-28 pb-24 md:pt-36">
        <div className="max-w-3xl mx-auto px-6 space-y-10">
          <Link
            href="/freelance#enquire"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Freelance Enquiry</span>
          </Link>

          <div className="space-y-4 pb-8 border-b border-border">
            <span className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-electric dark:text-paper block">
              Privacy Notice
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground">
              How Enquiry Details Are Handled
            </h1>
            <p className="text-base text-muted-foreground leading-relaxed">
              Transparency about how information submitted via the Start a Project form on{" "}
              <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-secondary text-foreground">
                /freelance
              </code>{" "}
              is processed and used.
            </p>
          </div>

          <div className="space-y-8 text-sm md:text-base text-muted-foreground leading-relaxed">
            <section className="space-y-2.5">
              <h2 className="text-lg font-bold text-foreground">
                1. Information You Provide
              </h2>
              <p>
                When you submit the freelance enquiry form, you share your name, email address, required service, project description, and any optional details you choose to include (business name, estimated budget, expected timeline, and reference links). Please do not include passwords, payment details, or other sensitive personal information.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg font-bold text-foreground">
                2. Processing via Formspree
              </h2>
              <p>
                Enquiry submissions are transmitted directly to and processed by{" "}
                <strong className="text-foreground font-semibold">Formspree</strong> on my behalf so they can be filtered for spam and delivered to my inbox (
                <a
                  href="mailto:niranjanl.design@gmail.com"
                  className="text-electric dark:text-paper font-medium hover:underline"
                >
                  niranjanl.design@gmail.com
                </a>
                ). Formspree operates as a third-party form processor under its own privacy and security practices.
              </p>
              <p>
                <a
                  href="https://formspree.io/legal/privacy-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-electric dark:text-paper hover:underline"
                >
                  <span>Read Formspree&apos;s Privacy Policy</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg font-bold text-foreground">
                3. How Your Information Is Used
              </h2>
              <p>
                Your enquiry details are used strictly to evaluate your project brief, follow up with clarifying questions, prepare a scope or quote, and communicate regarding potential freelance design collaboration. Your information is never sold or shared for unrelated marketing.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg font-bold text-foreground">
                4. Updates or Removal Requests
              </h2>
              <p>
                If you would like a submitted enquiry updated or deleted, email{" "}
                <a
                  href="mailto:niranjanl.design@gmail.com"
                  className="text-electric dark:text-paper font-medium hover:underline"
                >
                  niranjanl.design@gmail.com
                </a>{" "}
                with your request.
              </p>
            </section>
          </div>

          <div className="pt-8 border-t border-border flex flex-wrap gap-6 text-sm font-semibold">
            <Link
              href="/freelance#enquire"
              className="text-electric dark:text-paper hover:underline"
            >
              Return to Enquiry Form
            </Link>
            <Link
              href="/"
              className="text-foreground hover:text-electric dark:hover:text-paper transition-colors"
            >
              Main Portfolio
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
