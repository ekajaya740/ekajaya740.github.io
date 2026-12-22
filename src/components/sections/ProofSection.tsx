const incidents = [
  {
    title: 'The suite ran against the dev environment.',
    body: 'A passing result did not mean what it looked like. The fix pinned NODE_ENV=test.',
  },
  {
    title: 'A size baseline moved to fit the branch.',
    body: 'The branch passed and master failed. The baseline belongs to the repo, not to one change.',
  },
  {
    title: 'An error message named the wrong fault.',
    body: 'The next reader followed it to the wrong file.',
  },
];

export function ProofSection() {
  return (
    <section id="proof" className="relative z-20 bg-background border-t border-border">
      <div className="max-w-3xl mx-auto px-6 py-24 md:py-32">
        <header className="mb-12">
          <p className="font-mono text-xs tracking-[0.3em] text-accent mb-3">PROOF</p>
          <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-5xl font-bold text-foreground text-balance">
            What the gates caught.
          </h2>
        </header>

        <p className="text-muted-foreground leading-relaxed text-pretty mb-12">
          A coding agent can hand over a diff that builds and still be wrong. These failures reached a review
          gate, not production.
        </p>

        <ol className="space-y-6">
          {incidents.map((incident, index) => (
            <li key={incident.title} className="flex gap-5 border-t border-border pt-6">
              <span className="font-mono text-xs text-accent pt-1">{String(index + 1).padStart(2, '0')}</span>
              <div className="space-y-1">
                <h3 className="text-foreground font-semibold text-pretty">{incident.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed text-pretty">{incident.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <p className="text-muted-foreground leading-relaxed text-pretty mt-12">
          Read{' '}
          <a
            href="/work/agentic-delivery-system/"
            className="text-foreground underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:text-accent"
          >
            the agentic delivery case study
          </a>{' '}
          for the loop, or{' '}
          <a
            href="/blog/shipping-with-coding-agents/"
            className="text-foreground underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:text-accent"
          >
            the post
          </a>{' '}
          for the incidents.
        </p>
      </div>
    </section>
  );
}
