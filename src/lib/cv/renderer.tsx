import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import type { CSSProperties, ReactNode } from 'react';
import { Renderer } from '@takumi-rs/core';
import { fromJsx } from '@takumi-rs/helpers/jsx';
import { cv } from '../../data/cv';

const C = {
  paper: '#ffffff',
  ink: '#111111',
  muted: '#555555',
  rule: '#c8c8c8',
  ruleStrong: '#111111',
} as const;

const fontFile = (pkg: string, file: string) =>
  readFileSync(fileURLToPath(import.meta.resolve(`${pkg}/files/${file}`)));

const fonts = [
  {
    name: 'Source Serif 4',
    data: fontFile('@fontsource/source-serif-4', 'source-serif-4-latin-400-normal.woff'),
    weight: 400,
  },
  {
    name: 'Source Serif 4',
    data: fontFile('@fontsource/source-serif-4', 'source-serif-4-latin-600-normal.woff'),
    weight: 600,
  },
  {
    name: 'Source Serif 4',
    data: fontFile('@fontsource/source-serif-4', 'source-serif-4-latin-700-normal.woff'),
    weight: 700,
  },
];

const body: CSSProperties = {
  fontFamily: '"Source Serif 4"',
  fontSize: 14.5,
  lineHeight: 1.45,
  color: C.ink,
};

const small: CSSProperties = {
  fontFamily: '"Source Serif 4"',
  fontSize: 12.5,
  lineHeight: 1.45,
  color: C.muted,
};

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <div
      style={{
        display: 'flex',
        width: '100%',
        marginBottom: 10,
        paddingBottom: 5,
        borderBottom: `1px solid ${C.rule}`,
        fontFamily: '"Source Serif 4"',
        fontSize: 13,
        fontWeight: 700,
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        color: C.ink,
      }}
    >
      {children}
    </div>
  );
}

function Bullet({ children }: { children: ReactNode }) {
  return (
    <div style={{ display: 'flex', marginTop: 3 }}>
      <div style={{ ...body, width: 16, flexShrink: 0 }}>•</div>
      <div style={body}>{children}</div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', marginTop: 24 }}>
      <SectionTitle>{title}</SectionTitle>
      <div style={{ display: 'flex', flexDirection: 'column' }}>{children}</div>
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
        marginTop: 20,
      }}
    >
      <SectionTitle>{title}</SectionTitle>
      <div style={{ display: 'flex', flexDirection: 'column' }}>{children}</div>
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
          fontFamily: '"Source Serif 4"',
          fontSize: 19,
          fontWeight: 700,
          lineHeight: 1.25,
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
      <div style={{ ...small, flexShrink: 0 }}>{meta}</div>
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
        padding: '48px 56px',
        fontFamily: '"Source Serif 4"',
        color: C.ink,
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          gap: 32,
          borderBottom: `2px solid ${C.ruleStrong}`,
          paddingBottom: 20,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 760 }}>
          <div
            style={{
              display: 'flex',
              fontFamily: '"Source Serif 4"',
              fontSize: 46,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: '-0.02em',
            }}
          >
            {cv.name}
          </div>
          <div
            style={{
              fontFamily: '"Source Serif 4"',
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: '#333',
              marginTop: 10,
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
            ...small,
            fontSize: 12.5,
            lineHeight: 1.65,
          }}
        >
          <span>{cv.location}</span>
          <span>{cv.email}</span>
          {cv.links.map((link) => (
            <span key={link.href}>{link.label}</span>
          ))}
        </div>
      </div>

      <Section title="Summary">
        <div style={{ ...body, fontSize: 15, lineHeight: 1.5 }}>{cv.summary}</div>
      </Section>

      <Section title="Experience">
        {cv.experience.map((job) => (
          <div key={`${job.org}-${job.role}`} style={{ display: 'flex', flexDirection: 'column', marginTop: 14 }}>
            <EntryHeader title={job.role} meta={job.period} />
            <div style={{ ...small, marginTop: 3 }}>{job.org}</div>
            <div style={{ display: 'flex', flexDirection: 'column', marginTop: 4 }}>
              {job.highlights.map((highlight) => (
                <Bullet key={highlight}>{highlight}</Bullet>
              ))}
            </div>
          </div>
        ))}
      </Section>

      <Section title="Projects">
        {cv.projects.map((project) => (
          <div key={project.name} style={{ display: 'flex', flexDirection: 'column', marginTop: 14 }}>
            <EntryHeader title={project.name} meta={project.period} href={project.href} />
            <div style={{ display: 'flex', flexDirection: 'column', marginTop: 4 }}>
              {project.highlights.map((highlight) => (
                <Bullet key={highlight}>{highlight}</Bullet>
              ))}
            </div>
          </div>
        ))}
      </Section>

      <Section title="Education">
        <EntryHeader title={cv.education.degree} meta={cv.education.period} />
        <div style={{ ...body, marginTop: 3 }}>
          {cv.education.school} · GPA {cv.education.gpa}
        </div>
        <div style={{ ...small, marginTop: 2 }}>Thesis: “{cv.education.thesis}”</div>
      </Section>

      <Section title="Skills">
        {cv.skills.map((group) => (
          <div key={group.category} style={{ display: 'flex', marginTop: 4 }}>
            <div
              style={{
                ...small,
                width: 170,
                flexShrink: 0,
                fontWeight: 600,
                color: C.ink,
              }}
            >
              {group.category}
            </div>
            <div style={{ ...body, flex: 1 }}>{group.items.join(', ')}</div>
          </div>
        ))}
      </Section>

      <div style={{ display: 'flex', flexWrap: 'wrap', marginTop: 4 }}>
        <HalfSection title="Languages">
          {cv.languages.map((language) => (
            <div key={language} style={{ ...body, fontSize: 13 }}>
              {language}
            </div>
          ))}
        </HalfSection>
        <HalfSection title="Certifications">
          {cv.certifications.map((certification) => (
            <div key={certification} style={{ ...body, fontSize: 13 }}>
              {certification}
            </div>
          ))}
        </HalfSection>
        <HalfSection title="Awards">
          {cv.awards.map((award) => (
            <div key={award} style={{ ...body, fontSize: 13 }}>
              {award}
            </div>
          ))}
        </HalfSection>
        <HalfSection title="Professional Development">
          {cv.development.map((item) => (
            <div key={item} style={{ ...body, fontSize: 13 }}>
              {item}
            </div>
          ))}
        </HalfSection>
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          borderTop: `1px solid ${C.rule}`,
          marginTop: 24,
          paddingTop: 12,
          ...small,
          fontSize: 11,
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
    fontFamilies: ['Source Serif 4'],
  };

  const measured = await renderer.measure(node, options);
  const height = Math.ceil(measured.height);

  return renderer.render(node, { ...options, height, format: 'png' });
}
