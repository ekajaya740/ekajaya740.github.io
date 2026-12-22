import { cv } from '@/data/cv';

export function SkillsSection() {
  return (
    <section id="skills" className="relative z-20 bg-background border-t border-border">
      <div className="max-w-3xl mx-auto px-6 py-24 md:py-32">
        <header className="mb-16">
          <p className="font-mono text-xs tracking-[0.3em] text-accent mb-3">SKILLS</p>
          <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-5xl font-bold text-foreground text-balance">
            Tools and credentials.
          </h2>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {cv.skills.map((group) => (
            <div key={group.category}>
              <h3 className="text-sm font-bold text-foreground mb-3 font-mono tracking-wide">
                {group.category}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="text-xs font-mono px-2 py-1 bg-secondary border border-border rounded-full text-muted-foreground"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-20 pt-12 border-t border-border">
          <header className="mb-8">
            <p className="font-mono text-xs tracking-[0.3em] text-accent mb-3">EDUCATION & CREDENTIALS</p>
          </header>
          <div className="space-y-4">
            <div>
              <h3 className="text-base font-bold text-foreground">{cv.education.degree}</h3>
              <p className="text-sm text-muted-foreground">
                {cv.education.school} · {cv.education.period} · GPA {cv.education.gpa}
              </p>
              <p className="text-sm text-muted-foreground mt-1">Thesis: “{cv.education.thesis}”</p>
            </div>

            <div className="pt-4 space-y-2">
              <h3 className="text-base font-bold text-foreground mb-2">Certifications</h3>
              <ul className="space-y-1 text-sm text-muted-foreground">
                {cv.certifications.map((certification) => (
                  <li key={certification}>{certification}</li>
                ))}
              </ul>
            </div>

            <div className="pt-4 space-y-2">
              <h3 className="text-base font-bold text-foreground mb-2">Languages</h3>
              <ul className="space-y-1 text-sm text-muted-foreground">
                {cv.languages.map((language) => (
                  <li key={language}>{language}</li>
                ))}
              </ul>
            </div>

            <div className="pt-4 space-y-2">
              <h3 className="text-base font-bold text-foreground mb-2">Awards</h3>
              <ul className="space-y-1 text-sm text-muted-foreground">
                {cv.awards.map((award) => (
                  <li key={award}>{award}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
