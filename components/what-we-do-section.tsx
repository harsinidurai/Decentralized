import { Button } from "@/components/ui/button"

export function WhatWeDoSection() {
  return (
    <section className="relative py-20 bg-card/50">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative lg:h-[500px] flex items-center justify-center order-2 lg:order-1">
            <img
              src="/futuristic-holographic-brain-in-glowing-sphere-wit.jpg"
              alt="What We Do"
              className="w-full h-auto max-w-md object-contain relative z-10"
            />
            <div className="absolute inset-0 bg-secondary/20 blur-3xl rounded-full" />
          </div>

          <div className="space-y-6 order-1 lg:order-2">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground">How does it work?</h2>

            <div className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                VerifyChain uses blockchain technology to create self-sovereign digital identities. Your credentials are
                cryptographically secured and stored on a distributed ledger, giving you complete control over who
                accesses your data.
              </p>

              <p className="text-muted-foreground leading-relaxed">
                Through decentralized identifiers (DIDs) and verifiable credentials, you can prove your identity across
                multiple platforms without relying on centralized authorities. Your personal information stays private
                while maintaining verifiability and trust. Smart contracts automate verification processes, reducing
                friction and eliminating intermediaries.
              </p>
            </div>

            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold">
              Explore Platform
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
