import { TracingBeam } from '@/components/react/TracingBeam';
import {
  Timeline,
  TimelineConnector,
  TimelineDescription,
  TimelineItem,
  TimelineMarker,
  TimelineTime,
  TimelineTitle,
} from '@ui-sdk/react/timeline';

const experiences = [
  {
    role: 'Fullstack Web Developer',
    org: 'PT SUM Digital Konsultan',
    period: 'Oct 2024 — Present',
    dateTime: '2024-10',
    highlights: [
      'Placed on-site with an international client, contributing as a full member of their product development team',
      'Designed and developed a modular Spring Boot backend architecture to improve maintainability and scalability across multiple services',
      'Implemented secure authentication using Keycloak (OIDC), standardizing identity management across the system',
      'Built a time-based QR code system with HMAC validation, preventing replay attacks and improving access security',
      'Designed and executed concurrency tests using K6 to simulate high-load scenarios, identifying race conditions and improving system reliability',
      'Containerized the application using Docker, ensuring consistent development and production environments',
      'Developed and maintained client web applications using Ruby on Rails, focusing on performance optimization and feature delivery',
      'Built a modern frontend for a file translation service using Nuxt 3, Pinia, and Zod/Vee-Validate, improving form reliability and user experience',
      'Optimized client-side performance by leveraging IndexedDB and Local Storage for efficient data handling',
      'Collaborated within a structured development workflow using version control and team-based delivery practices',
    ],
  },
  {
    role: 'Junior Software Developer Intern',
    org: 'Geonet.me',
    period: 'Mar — Jun 2023',
    dateTime: '2023-03',
    highlights: [
      'Contributed to front-end modernization by migrating legacy codebases to Next.js, TypeScript, and Tailwind CSS',
      'Helped establish a monorepo architecture (Turborepo) to improve code reuse and development efficiency',
      'Collaborated with the development team using Git/GitHub for version control and project coordination',
    ],
  },
];

export function ExperienceSection() {
  return (
    <section id="experience" className="relative z-20 bg-background border-t border-border">
      <div className="max-w-3xl mx-auto px-6 py-24 md:py-32">
        <header className="mb-16">
          <p className="font-mono text-xs tracking-[0.3em] text-accent mb-3">EXPERIENCE</p>
          <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-5xl font-bold text-foreground text-balance">
            Where I've worked.
          </h2>
        </header>

        <TracingBeam>
          <Timeline aria-label="Work experience" className="space-y-12 pl-6 md:pl-8">
            {experiences.map((experience) => (
              <TimelineItem key={experience.org} className="relative group">
                <TimelineMarker className="absolute -left-3 md:-left-4 top-2 h-1.5 w-1.5 rounded-full bg-accent" />
                <TimelineConnector className="hidden" />

                <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-1 mb-3">
                  <TimelineTitle
                    render={<h3 />}
                    className="text-lg font-bold text-foreground"
                  >
                    {experience.role}
                  </TimelineTitle>
                  <TimelineTime
                    dateTime={experience.dateTime}
                    className="font-mono text-xs text-muted-foreground"
                  >
                    {experience.period}
                  </TimelineTime>
                </div>

                <TimelineDescription>
                  <p className="font-mono text-sm text-accent mb-3">{experience.org}</p>
                  <ul className="space-y-2">
                    {experience.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="text-sm text-muted-foreground leading-relaxed flex items-start gap-2"
                      >
                        <span className="mt-1.5 w-1 h-1 rounded-full bg-muted-foreground flex-shrink-0" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </TimelineDescription>
              </TimelineItem>
            ))}
          </Timeline>
        </TracingBeam>
      </div>
    </section>
  );
}
