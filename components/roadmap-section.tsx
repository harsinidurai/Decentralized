export function RoadmapSection() {
  const phases = [
    { name: "GENESIS", period: "Q1 2025 - Q2 2025" },
    { name: "VERIFY", period: "Q2 2025 - Q3 2025" },
    { name: "CONNECT", period: "Q3 2025 - Q4 2025" },
    { name: "SCALE", period: "Q4 2025 - Q1 2026" },
  ]

  return (
    <section className="relative py-20 grid-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">Roadmap</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Our development phases focus on building a robust decentralized identity infrastructure. From core protocol
            development to enterprise integration, we're creating the future of digital identity verification.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {phases.map((phase, index) => (
            <div key={index} className="relative group">
              <div className="absolute inset-0 bg-accent/10 blur-xl rounded-lg" />
              <div
                className="relative p-8 border-2 border-accent/30 rounded-lg bg-card/50 backdrop-blur-sm hover:border-accent/60 transition-all duration-300"
                style={{
                  clipPath: "polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)",
                }}
              >
                <div className="text-center space-y-4">
                  <h3 className="text-2xl font-bold text-foreground">{phase.name}</h3>
                  <p className="text-sm text-muted-foreground">{phase.period}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
