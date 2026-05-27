export default function Contact() {
  return (
    <main className="max-w-4xl mx-auto px-6 pt-32 pb-24">
      <div className="mb-12">
        <span className="label">Contact</span>
        <h1 className="mt-4 text-3xl font-light text-text-primary">
          Get in Touch
        </h1>
        <p className="mt-3 max-w-md text-sm text-text-secondary leading-relaxed">
          Open to placement opportunities, recruitment analysis roles, and conversations 
          about football analysis and scouting methodology.
        </p>
      </div>

      <div className="divider mb-12" />

      <div className="grid md:grid-cols-2 gap-12">

        <div className="space-y-8">
          <div>
            <span className="label mb-3 block">Email</span>
            <a
              href="mailto:jonathan.ptang7@gmail.com"
              className="text-sm text-text-secondary hover:text-text-primary transition-colors"
            >
              jonathan.ptang7@gmail.com
            </a>
          </div>

          <div>
            <span className="label mb-3 block">LinkedIn</span>
            <a
              href="https://www.linkedin.com/in/jonathantang04"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-text-secondary hover:text-text-primary transition-colors"
            >
              linkedin.com/in/jonathantang04
            </a>
          </div>

          <div>
            <span className="label mb-3 block">CV</span>
            <p className="text-sm text-text-secondary">
              Available on request via email or LinkedIn.
            </p>
          </div>

          <div>
            <span className="label mb-3 block">Based</span>
            <p className="text-sm text-text-secondary">
              Currently — Santa Barbara, California, USA
            </p>
            <p className="text-sm text-text-secondary mt-1">
              From September 2026 — Loughborough, UK
            </p>
          </div>
        </div>

        <div className="card p-6">
          <span className="label mb-4 block">Current Status</span>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-accent-highlight mt-1.5 shrink-0" />
              <p className="text-sm text-text-secondary">
                Completing BA Economics at UC Santa Barbara — June 2026
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-accent-highlight mt-1.5 shrink-0" />
              <p className="text-sm text-text-secondary">
                Conditional offer — MSc Applied Sport Performance Analysis, Loughborough University
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-accent-highlight mt-1.5 shrink-0" />
              <p className="text-sm text-text-secondary">
                Actively pursuing placement opportunities in professional football recruitment analysis
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-accent-highlight mt-1.5 shrink-0" />
              <p className="text-sm text-text-secondary">
                Dual US/UK citizen — eligible to work in the UK without visa sponsorship
              </p>
            </div>
          </div>
        </div>

      </div>
    </main>
  )
}
