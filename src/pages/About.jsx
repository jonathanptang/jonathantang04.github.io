export default function About() {
  return (
    <main className="max-w-4xl mx-auto px-6 pt-32 pb-24">
      <div className="mb-12">
        <span className="label">About</span>
        <h1 className="mt-4 text-3xl font-light text-text-primary">
          Jonathan Tang
        </h1>
      </div>

      <div className="divider mb-12" />

      <div className="grid md:grid-cols-3 gap-12">

        {/* Main content */}
        <div className="md:col-span-2 space-y-8">
          <section>
            <span className="label mb-4 block">Background</span>
            <p className="text-sm text-text-secondary leading-relaxed">
              I am a dual US/UK citizen completing a BA in Economics at the University of California, 
              Santa Barbara, with a conditional offer to study MSc Applied Sport Performance Analysis 
              at Loughborough University from September 2026. My path into football analysis has been 
              unconventional — growing up in the United States, I had to actively seek out the game 
              and build my analytical foundation from the ground up.
            </p>
          </section>

          <section>
            <span className="label mb-4 block">Analytical Philosophy</span>
            <p className="text-sm text-text-secondary leading-relaxed">
              I believe effective recruitment analysis sits at the intersection of data and context. 
              Numbers surface candidates — film validates them. My approach combines Python-built 
              scouting pipelines with structured video analysis, always anchored to the specific 
              tactical and positional demands of the club I'm working for. I build scoring models 
              around positional KPIs that reflect how a team actually plays, not generic performance 
              benchmarks.
            </p>
          </section>

          <section>
            <span className="label mb-4 block">Experience</span>
            <p className="text-sm text-text-secondary leading-relaxed">
              As the sole analyst for UCSB Men's Soccer — a Division 1 programme operating on a 
              Wednesday-Saturday match cycle — I managed opposition scouting, post-match review, 
              and performance reporting simultaneously. I was responsible for the full Hudl capture 
              and analysis pipeline, working closely with coaching staff to produce pre-match 
              scouting packages and player-facing video sessions. I also redesigned the club's 
              opposition scouting framework and delivered an end-of-season recruitment analysis 
              presentation to support squad planning.
            </p>
          </section>

          <section>
            <span className="label mb-4 block">Current Focus</span>
            <p className="text-sm text-text-secondary leading-relaxed">
              My independent project work focuses on building recruitment briefs to professional 
              club standards — combining API data pipelines, weighted scoring models, Fotmob 
              percentile validation, and structured video analysis. My goal is to work as a 
              recruitment or performance analyst in professional football in the UK, while 
              developing the technical and communicative skills needed to deliver impactful 
              insights at the first-team level.
            </p>
          </section>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          <section>
            <span className="label mb-4 block">Education</span>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-text-primary">Loughborough University</p>
                <p className="text-xs text-text-muted mt-0.5">MSc Applied Sport Performance Analysis</p>
                <p className="font-mono text-xs text-text-muted mt-0.5">2026 — 2027</p>
              </div>
              <div>
                <p className="text-sm text-text-primary">UC Santa Barbara</p>
                <p className="text-xs text-text-muted mt-0.5">BA Economics — GPA 3.69</p>
                <p className="font-mono text-xs text-text-muted mt-0.5">2022 — 2026</p>
              </div>
            </div>
          </section>

          <section>
            <span className="label mb-4 block">Tools</span>
            <div className="space-y-1.5">
              {[
                'Python (httpx, pandas, mplsoccer)',
                'Wyscout',
                'Hudl',
                'Fotmob / Sofascore',
                'Tableau',
                'Excel',
                'Transfermarkt',
                'Canva / FMStadio',
                'iMovie',
              ].map((tool) => (
                <p key={tool} className="text-xs font-mono text-text-muted">{tool}</p>
              ))}
            </div>
          </section>

          <section>
            <span className="label mb-4 block">Areas</span>
            <div className="space-y-1.5">
              {[
                'Recruitment Analysis',
                'Player Identification',
                'Opposition Scouting',
                'Tactical Profiling',
                'Video Analysis',
                'Performance Reporting',
              ].map((area) => (
                <p key={area} className="text-xs font-mono text-text-muted">{area}</p>
              ))}
            </div>
          </section>
        </div>

      </div>
    </main>
  )
}
