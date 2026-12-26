import { cv } from '@/data/cv';

export interface WorkCard {
  id: string;
  title: string;
  summary: string;
  timeframe: string;
  stack: string[];
}

export function ProjectsSection({ work }: { work: WorkCard[] }) {
  const earlier = cv.projects.filter((project) => !project.work);

  return (
    <section id="projects" className="relative z-20 bg-background border-t border-border">
      <div className="max-w-3xl mx-auto px-6 py-24 md:py-32">
        <header className="mb-16">
          <p className="font-mono text-xs tracking-[0.3em] text-accent mb-3">PROJECTS</p>
          <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-5xl font-bold text-foreground text-balance">
            Selected projects.
          </h2>
        </header>

        <div className="space-y-8">
          {work.map((project) => (
            <article
              key={project.id}
              className="p-6 md:p-8 border border-border rounded-xl hover:border-accent transition-colors"
            >
              <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-1 mb-3">
                <h3 className="text-lg font-bold text-foreground">{project.title}</h3>
                <span className="font-mono text-xs text-muted-foreground">{project.timeframe}</span>
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed mb-4 text-pretty">{project.summary}</p>

              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-1 text-[10px] font-mono border border-border rounded-full text-muted-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <a
                href={`/work/${project.id}/`}
                className="mt-5 inline-flex min-h-11 items-center font-mono text-[10px] uppercase tracking-[0.15em] text-foreground underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:decoration-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
              >
                Read the case study
              </a>
            </article>
          ))}
        </div>

        {earlier.length > 0 && (
          <p className="mt-10 pt-6 border-t border-border font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
            Earlier — {earlier.map((project) => `${project.name} (${project.period})`).join(' · ')}
          </p>
        )}
      </div>
    </section>
  );
}
