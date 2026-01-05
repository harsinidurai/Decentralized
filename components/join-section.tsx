import { Button } from "@/components/ui/button"

export function JoinSection() {
  return (
    <section className="relative py-32 bg-card/50 overflow-hidden">
      <div className="absolute inset-0 grid-background" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl lg:text-6xl font-bold text-foreground text-balance">Join the Identity Revolution</h2>

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Be part of the decentralized identity ecosystem. Whether you're a developer building verification systems,
            an enterprise seeking secure authentication, or an individual taking control of your digital identity -
            start your journey today.
          </p>

          <div className="flex flex-wrap gap-4 justify-center pt-6">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold px-8">
              Start Building
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-accent text-accent hover:bg-accent hover:text-accent-foreground font-semibold px-8 bg-transparent"
            >
              Get Verified Now
            </Button>
          </div>
        </div>
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent pointer-events-none" />
    </section>
  )
}
