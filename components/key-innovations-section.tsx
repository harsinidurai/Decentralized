import { Shield, Key, Globe } from "lucide-react"

export function KeyInnovationsSection() {
  const innovations = [
    {
      icon: Shield,
      description:
        "Advanced cryptographic algorithms ensure your identity data remains secure and tamper-proof. Multi-signature validation and biometric integration provide military-grade security.",
    },
    {
      icon: Key,
      description:
        "Decentralized key management system puts you in complete control. No single point of failure, no centralized databases vulnerable to breaches or unauthorized access.",
    },
    {
      icon: Globe,
      description:
        "Universal identity standards enable seamless verification across borders and platforms. One identity recognized globally by governments, institutions, and enterprises.",
    },
  ]

  return (
    <section className="relative py-20 grid-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">Key Innovations</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Pioneering the next generation of identity verification with cutting-edge blockchain technology,
            zero-knowledge proofs, and decentralized architecture for unparalleled security and privacy.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {innovations.map((innovation, index) => (
            <div key={index} className="relative group">
              <div className="absolute inset-0 bg-accent/5 blur-2xl rounded-lg" />
              <div className="relative">
                {/* Connection line */}
                {index < innovations.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-0.5 bg-accent/30 z-0" />
                )}

                <div className="relative p-8 border border-accent/30 rounded-lg bg-card/50 backdrop-blur-sm hover:border-accent/60 hover:bg-card/60 transition-all duration-300">
                  {/* Top connection point */}
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full border-2 border-accent bg-card flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-accent" />
                  </div>

                  <div className="flex flex-col items-center text-center space-y-6">
                    <div className="relative w-20 h-20 rounded-full border-2 border-accent/50 bg-accent/10 flex items-center justify-center">
                      <div className="absolute inset-0 bg-accent/20 blur-xl rounded-full" />
                      <innovation.icon className="w-10 h-10 text-accent relative z-10" />
                    </div>

                    <p className="text-sm text-muted-foreground leading-relaxed">{innovation.description}</p>
                  </div>

                  {/* Bottom connection point */}
                  <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full border-2 border-accent bg-card flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-accent" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
