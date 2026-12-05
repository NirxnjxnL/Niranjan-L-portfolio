import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />
      <main className="flex-1 flex items-center justify-center pt-28 pb-24 px-6">
        <div className="max-w-xl text-center space-y-6">
          <span className="text-xs font-mono font-semibold uppercase tracking-[0.18em] text-electric dark:text-paper block">
            404 &mdash; Page Not Found
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground">
            This page doesn&apos;t exist.
          </h1>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
            The link may have moved or been mistyped. Explore selected work on the main portfolio or visit the freelance page.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity w-full sm:w-auto"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Portfolio</span>
            </Link>
            <Link
              href="/freelance"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-foreground/25 text-foreground text-sm font-semibold hover:border-foreground transition-colors w-full sm:w-auto"
            >
              <span>Freelance Services</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
