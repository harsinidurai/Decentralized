import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden grid-background">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 z-10">
            <div className="inline-block">
              <div className="h-px w-12 bg-accent mb-6" />
            </div>

            <h1 className="text-5xl lg:text-7xl font-bold leading-tight text-balance">
              <span className="text-foreground">Decentralized</span>
              <br />
              <span className="text-foreground">Identity Verification</span>
            </h1>

            <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
              Take control of your digital identity with blockchain-powered verification. Secure, private, and
              interoperable identity management that puts you in control of your personal data.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold">
                Create Identity
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-accent text-accent hover:bg-accent hover:text-accent-foreground font-semibold bg-transparent"
              >
                Learn More <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="relative lg:h-[600px] flex items-center justify-center">
            <img
              src="/futuristic-3d-isometric-blockchain-platform-with-g.jpg"
              alt="Blockchain Platform"
              className="w-full h-auto max-w-2xl object-contain relative z-10"
            />
            <div className="absolute inset-0 bg-accent/10 blur-3xl rounded-full" />
          </div>
        </div>
      </div>
    </section>
  )
}
