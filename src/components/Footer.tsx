export default function Footer() {
  const currentYear = new Date().getFullYear()
  return (
    <footer className="py-10 border-t border-border bg-background">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-3 text-muted-foreground text-sm">
        <p>&copy; {currentYear} Niranjan L. All rights reserved.</p>
        <p>Independent graphic designer / Bengaluru</p>
      </div>
    </footer>
  )
}
