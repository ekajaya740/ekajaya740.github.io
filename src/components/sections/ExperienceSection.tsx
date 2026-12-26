import { cv } from '@/data/cv';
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
            {cv.experience.map((experience) => (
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
                  <p className="font-mono text-sm text-muted-foreground mb-3">{experience.org}</p>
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
