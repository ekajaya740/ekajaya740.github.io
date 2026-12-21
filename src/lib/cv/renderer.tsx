import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import type { CSSProperties, ReactNode } from 'react';
import { Renderer } from '@takumi-rs/core';
import { fromJsx } from '@takumi-rs/helpers/jsx';
import { cv } from '../../data/cv';

const C = {
  paper: '#f5f5f5',
  ink: '#141414',
  muted: '#5c5c5c',
  accent: '#dd0303',
  border: '#d4d4d4',
} as const;

const fontFile = (pkg: string, file: string) =>
  readFileSync(fileURLToPath(import.meta.resolve(`${pkg}/files/${file}`)));

const fonts = [
  {
    name: 'Sansation',
    data: fontFile('@fontsource/sansation', 'sansation-latin-400-normal.woff'),
    weight: 400,
  },
  {
    name: 'Sansation',
    data: fontFile('@fontsource/sansation', 'sansation-latin-700-normal.woff'),
    weight: 700,
  },
  {
    name: 'Goldman',
    data: fontFile('@fontsource/goldman', 'goldman-latin-700-normal.woff'),
    weight: 700,
  },
  {
    name: 'Share Tech Mono',
    data: fontFile('@fontsource/share-tech-mono', 'share-tech-mono-latin-400-normal.woff'),
    weight: 400,
  },
];

const body: CSSProperties = {
  fontFamily: 'Sansation',
  fontSize: 14.5,
  lineHeight: 1.45,
  color: C.ink,
};

const mono: CSSProperties = {
  fontFamily: 'Share Tech Mono',
  letterSpacing: '0.04em',
};

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <div
      style={{
        ...mono,
        fontSize: 13,
        letterSpacing: '0.3em',
        textTransform: 'uppercase',
        color: C.accent,
      }}
    >
      {children}
    </div>
  );
}

function Bullet({ children }: { children: ReactNode }) {
  return (
    <div style={{ display: 'flex', marginTop: 5 }}>
      <div
        style={{
          width: 6,
          height: 6,
          flexShrink: 0,
          backgroundColor: C.accent,
          marginTop: 7,
          marginRight: 10,
        }}
      />
      <div style={body}>{children}</div>
    </div>
  );
}

 function Section({ title, children }: { title: string; children: ReactNode }) {
   return (
     <div style={{ display: 'flex', flexDirection: 'column', marginTop: 28 }}>
       <SectionTitle>{title}</SectionTitle>
       <div style={{ display: 'flex', flexDirection: 'column', marginTop: 12 }}>{children}</div>
     </div>
   );
}

function HalfSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        width: '50%',
        boxSizing: 'border-box',
        paddingRight: 24,
        marginTop: 24,
      }}
    >
      <SectionTitle>{title}</SectionTitle>
      <div style={{ display: 'flex', flexDirection: 'column', marginTop: 10 }}>{children}</div>
    </div>
  );
}

function EntryHeader({
  title,
  meta,
  href,
}: {
  title: string;
  meta: string;
  href?: string;
}) {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'baseline',
        gap: 24,
      }}
    >
      <div
        style={{
          display: 'flex',
          fontFamily: 'Goldman',
          fontSize: 20,
          fontWeight: 700,
          lineHeight: 1.2,
          letterSpacing: '-0.01em',
        }}
      >
        {href ? (
          <a href={href} style={{ color: C.ink, textDecoration: 'none' }}>
            {title}
          </a>
        ) : (
          title
        )}
      </div>
      <div style={{ ...mono, fontSize: 12, color: C.muted, flexShrink: 0 }}>{meta}</div>
    </div>
  );
}

export function CvImage() {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        backgroundColor: C.paper,
        padding: '56px 64px',
        fontFamily: 'Sansation',
        color: C.ink,
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          gap: 32,
          borderBottom: `2px solid ${C.accent}`,
          paddingBottom: 24,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 760 }}>
          <div
            style={{
              display: 'flex',
              fontFamily: 'Goldman',
              fontSize: 52,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: '-0.03em',
            }}
          >
            {cv.name}
          </div>
          <div
            style={{
              ...mono,
              fontSize: 15,
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: C.accent,
              marginTop: 12,
            }}
          >
            {cv.title}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-end',
            width: 300,
            ...mono,
            fontSize: 12,
            lineHeight: 1.7,
            color: C.muted,
          }}
        >
          <span>{cv.location}</span>
          <span>{cv.email}</span>
          {cv.links.map((link) => (
            <span key={link.href}>{link.label}</span>
          ))}
        </div>
      </div>

      <div style={{ ...body, fontSize: 15.5, lineHeight: 1.55, marginTop: 24 }}>{cv.summary}</div>

      <Section title="Experience">
        {cv.experience.map((job) => (
          <div key={`${job.org}-${job.role}`} style={{ display: 'flex', flexDirection: 'column', marginTop: 16 }}>
            <EntryHeader title={job.role} meta={job.period} />
            <div style={{ ...mono, fontSize: 12.5, color: C.accent, marginTop: 4 }}>{job.org}</div>
            <div style={{ display: 'flex', flexDirection: 'column', marginTop: 8 }}>
              {job.highlights.map((highlight) => (
                <Bullet key={highlight}>{highlight}</Bullet>
              ))}
            </div>
          </div>
        ))}
      </Section>

      <Section title="Projects">
        {cv.projects.map((project) => (
          <div key={project.name} style={{ display: 'flex', flexDirection: 'column', marginTop: 16 }}>
            <EntryHeader title={project.name} meta={project.period} href={project.href} />
            <div style={{ display: 'flex', flexDirection: 'column', marginTop: 8 }}>
              {project.highlights.map((highlight) => (
                <Bullet key={highlight}>{highlight}</Bullet>
              ))}
            </div>
          </div>
        ))}
      </Section>

      <Section title="Education">
        <EntryHeader title={cv.education.degree} meta={cv.education.period} />
        <div style={{ ...body, marginTop: 4 }}>
          {cv.education.school} · GPA {cv.education.gpa}
        </div>
        <div style={{ ...body, color: C.muted, marginTop: 2 }}>Thesis: “{cv.education.thesis}”</div>
      </Section>

      <Section title="Skills">
        {cv.skills.map((group) => (
          <div key={group.category} style={{ display: 'flex', marginTop: 6 }}>
            <div style={{ ...mono, fontSize: 12, color: C.muted, width: 180, flexShrink: 0 }}>
              {group.category}
            </div>
            <div style={{ ...body, flex: 1 }}>{group.items.join(', ')}</div>
          </div>
        ))}
      </Section>

      <div style={{ display: 'flex', flexWrap: 'wrap', marginTop: 8 }}>
        <HalfSection title="Languages">
          {cv.languages.map((language) => (
            <div key={language} style={body}>
              {language}
            </div>
          ))}
        </HalfSection>
        <HalfSection title="Certifications">
          {cv.certifications.map((certification) => (
            <div key={certification} style={body}>
              {certification}
            </div>
          ))}
        </HalfSection>
        <HalfSection title="Awards">
          {cv.awards.map((award) => (
            <div key={award} style={body}>
              {award}
            </div>
          ))}
        </HalfSection>
        <HalfSection title="Professional Development">
          {cv.development.map((item) => (
            <div key={item} style={body}>
              {item}
            </div>
          ))}
        </HalfSection>
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          borderTop: `1px solid ${C.border}`,
          marginTop: 28,
          paddingTop: 16,
          ...mono,
          fontSize: 11,
          color: C.muted,
        }}
      >
        <span>{cv.name}</span>
        <span>{cv.website}</span>
      </div>
    </div>
  );
}

export async function renderCvImage() {
  const { node, css } = await fromJsx(<CvImage />);
  const renderer = new Renderer();
  const options = {
    width: 1240,
    css,
    fonts,
    fontFamilies: ['Sansation', 'Goldman', 'Share Tech Mono'],
  };

  const measured = await renderer.measure(node, options);
  const height = Math.ceil(measured.height);

  return renderer.render(node, { ...options, height, format: 'png' });
}
