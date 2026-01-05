export function CoreFeaturesSection() {
  const features = [
    {
      title: "Self-Sovereign Identity",
      description:
        "Users own and control their digital identities without relying on centralized authorities. Store credentials securely on blockchain with cryptographic proof of ownership.",
    },
    {
      title: "Verifiable Credentials",
      description:
        "Issue and verify tamper-proof digital credentials instantly. Educational certificates, employment records, and licenses verified in seconds without intermediaries.",
    },
    {
      title: "Privacy Preservation",
      description:
        "Zero-knowledge proofs enable identity verification without exposing personal data. Share only what's necessary while maintaining complete privacy control.",
    },
    {
      title: "Cross-Chain Identity",
      description:
        "Interoperable identity protocols work across multiple blockchains. One identity, unlimited applications. Seamlessly authenticate across DeFi, Web3, and traditional platforms.",
    },
  ]

  return (
    <section className="relative py-20 bg-card/50">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground">Core Features</h2>

            <div className="space-y-4">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="relative group p-6 border border-accent/30 rounded-lg bg-card/30 backdrop-blur-sm hover:border-accent/60 hover:bg-card/50 transition-all duration-300"
                >
                  <div className="absolute inset-0 bg-accent/5 blur-xl rounded-lg opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative">
                    <h3 className="text-xl font-bold text-foreground mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative lg:h-[600px] flex items-center justify-center">
            <img
              src="/3d-isometric-blockchain-server-with-transparent-gl.jpg"
              alt="Core Features"
              className="w-full h-auto max-w-lg object-contain relative z-10"
            />
            <div className="absolute inset-0 bg-secondary/20 blur-3xl rounded-full" />
          </div>
        </div>
      </div>
    </section>
  )
}
