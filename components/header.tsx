import { Button } from "@/components/ui/button"
import Link from "next/link"

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="relative w-10 h-10">
              <svg viewBox="0 0 40 40" className="w-full h-full">
                <polygon
                  points="20,5 30,12 30,28 20,35 10,28 10,12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-accent"
                />
                <circle cx="20" cy="20" r="6" fill="currentColor" className="text-accent" />
              </svg>
            </div>
            <span className="text-xl font-bold text-foreground">
              Verify<span className="text-accent">Chain</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link href="#solutions" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Solutions
            </Link>
            <Link href="#technology" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Technology
            </Link>
            <Link href="#developers" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Developers
            </Link>
          </nav>

          <Button className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold">Get Verified</Button>
        </div>
      </div>
    </header>
  )
}
