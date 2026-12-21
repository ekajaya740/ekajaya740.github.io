import { ExternalLink } from 'lucide-react';
import { Button } from '@ui-sdk/react/button';

const projects = [
  {
    name: 'Profill.link',
    href: 'https://profill.link',
    period: 'Aug 2025 — Present',
    description:
      'High-performance, customizable digital identity platform supporting multi-language profiles, dynamic theming, and contact-sharing features.',
    stack: ['Astro', 'Hono', 'PostgreSQL', 'TimescaleDB', 'Redis', 'Cloudflare Workers'],
  },
  {
    name: 'Confection Information System',
    period: 'Jan — May 2024',
    description:
      'End-to-end web-based information system for CV. Khris Production, from UI/UX design to deployment.',
    stack: ['Next.js', 'TypeScript', 'Fiber', 'Google Cloud Run'],
  },
];

export function ProjectsSection() {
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
          {projects.map((project) => (
            <article
              key={project.name}
              className="group p-6 md:p-8 border border-border rounded-xl hover:border-accent transition-colors"
            >
              <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-1 mb-3">
                <h3 className="text-lg font-bold text-foreground group-hover:text-accent transition-colors">
                  {project.href ? (
                    <Button
                      render={
                        <a
                          href={project.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${project.name} in new tab`}
                        />
                      }
                      className="inline-flex items-center gap-1.5 hover:underline underline-offset-4 decoration-accent/50"
                    >
                      {project.name}
                      <ExternalLink size={14} className="opacity-50" />
                    </Button>
                  ) : (
                    project.name
                  )}
                </h3>
                <time className="font-mono text-xs text-muted-foreground">{project.period}</time>
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed mb-4 text-pretty">{project.description}</p>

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
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
