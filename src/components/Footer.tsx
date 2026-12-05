import Link from "next/link"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="py-10 border-t border-border bg-background">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-muted-foreground text-sm">
        <p>&copy; {currentYear} Niranjan L. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <Link href="/freelance" className="hover:text-foreground transition-colors">
            Freelance
          </Link>
          <p className="font-medium">Built with precision and purpose.</p>
        </div>
      </div>
    </footer>
  )
}
