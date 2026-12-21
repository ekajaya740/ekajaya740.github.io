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
            Full-stack, mostly backend.
          </h2>
        </header>

        <div className="space-y-6 text-muted-foreground leading-relaxed text-pretty">
          <p>
            I'm a full-stack engineer in Bali. Most of my work is backend and cloud: Spring Boot
            and Node.js services, authentication, concurrency, analytics, and the infrastructure
            around them. I build the frontend too, usually with Next.js or Astro.
          </p>
          <p>
            I run coding agents as part of the delivery workflow: repo rules, issue-to-code
            planning, isolated worktrees, and review gates. I'm open to remote roles and project
            work.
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
