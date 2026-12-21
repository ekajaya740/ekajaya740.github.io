const tags = [
  'Spring Boot',
  'Node.js',
  'Next.js',
  'Astro',
  'TypeScript',
  'PostgreSQL',
  'Docker',
];

export function AboutSection() {
  return (
    <section id="about" className="relative z-20 bg-background border-t border-border">
      <div className="max-w-3xl mx-auto px-6 py-24 md:py-32">
        <header className="mb-12">
          <p className="font-mono text-xs tracking-[0.3em] text-accent mb-3">ABOUT</p>
          <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-5xl font-bold text-foreground text-balance">
            I build things that scale.
          </h2>
        </header>

        <div className="space-y-6 text-muted-foreground leading-relaxed text-pretty">
          <p>
            Full-stack engineer focused on building scalable, production-ready web applications,
            with strong expertise in backend systems and cloud-native infrastructure. Experienced
            in designing and delivering end-to-end products using Spring Boot, Node.js, and modern
            frontend frameworks, with hands-on work in authentication, concurrency, and analytics.
          </p>
          <p>
            Actively integrates AI-assisted development workflows to enhance productivity and
            streamline software delivery. Currently based in <strong className="text-foreground">Bali, Indonesia</strong>
            {' '}and open to remote opportunities worldwide.
          </p>
        </div>

        <div className="mt-12 flex flex-wrap gap-3">
          {tags.map((tag) => (
            <span
              key={tag}
              className="inline-block px-3 py-1 text-xs font-mono border border-border rounded-full text-muted-foreground hover:border-accent hover:text-accent transition-colors"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
