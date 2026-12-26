import { cv } from '@/data/cv';

export function AboutSection() {
  return (
    <section id="about" className="relative z-20 bg-background border-t border-border">
      <div className="max-w-3xl mx-auto px-6 py-24 md:py-32">
        <header className="mb-12">
          <p className="font-mono text-xs tracking-[0.3em] text-accent mb-3">ABOUT</p>
          <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-5xl font-bold text-foreground text-balance">
            Web apps and coding agents.
          </h2>
        </header>

        <div className="space-y-6 text-muted-foreground leading-relaxed text-pretty">
          <p>{cv.summary}</p>
          <p>{cv.aboutDelivery}</p>
          <p>
            I run this loop on{' '}
            <a
              href="/work/profill-link/"
              className="text-foreground underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:text-accent"
            >
              Profill.link
            </a>. Its case study covers the product and the delivery path.
          </p>
        </div>

        <div className="mt-12 flex flex-wrap gap-3">
          {cv.featuredSkills.map((tag) => (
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
