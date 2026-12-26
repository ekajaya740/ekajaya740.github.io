import type { CSSProperties } from 'react';
import { Button } from '@ui-sdk/react/button';
import { WoeHeatmap, type WoeHeatmapProps } from '../shaders/WoeHeatmap';
import { useMediaQuery } from '../../../hooks/useMediaQuery';
import { useContainerSize } from '../../../hooks/useContainerSize';
import { cv } from '@/data/cv';
import { profileLinks } from '@/lib/profile-links';

const primaryCtaStyle: CSSProperties = {
  padding: '0.75rem 1.5rem',
  backgroundColor: 'var(--color-foreground, #fafafa)',
  color: 'var(--color-background, #141414)',
  borderRadius: '0.375rem',
  fontFamily: 'var(--font-mono)',
  fontSize: '0.875rem',
  fontWeight: 500,
  textDecoration: 'none',
};

const secondaryCtaStyle: CSSProperties = {
  padding: '0.75rem 1.5rem',
  border: '1px solid var(--color-border, #27272a)',
  borderRadius: '0.375rem',
  fontFamily: 'var(--font-mono)',
  fontSize: '0.875rem',
  fontWeight: 500,
  textDecoration: 'none',
  color: 'inherit',
};

interface ShaderPreset {
  scale: number;
  offsetX: number;
  offsetY: number;
}

/**
 * Aspect-ratio anchors for the heat mark: (aspect, scale, offsetX).
 * Values between anchors are interpolated so resizing never jumps the mark.
 */
const PRESET_ANCHORS = [
  { aspect: 0.5, scale: 1.0, offsetX: 0 },
  { aspect: 0.75, scale: 0.5, offsetX: 0 },
  { aspect: 1.0, scale: 0.8, offsetX: 0.02 },
  { aspect: 1.6, scale: 0.8, offsetX: 0.2 },
  { aspect: 2.2, scale: 0.8, offsetX: 0.2 },
  { aspect: 3.0, scale: 0.85, offsetX: 0.32 },
] as const;

function getPreset(aspect: number): ShaderPreset {
  const first = PRESET_ANCHORS[0];
  const last = PRESET_ANCHORS[PRESET_ANCHORS.length - 1];
  if (aspect <= first.aspect) return { scale: first.scale, offsetX: first.offsetX, offsetY: 0 };
  if (aspect >= last.aspect) return { scale: last.scale, offsetX: last.offsetX, offsetY: 0 };

  for (let i = 1; i < PRESET_ANCHORS.length; i++) {
    const a = PRESET_ANCHORS[i - 1];
    const b = PRESET_ANCHORS[i];
    if (aspect <= b.aspect) {
      const t = (aspect - a.aspect) / (b.aspect - a.aspect);
      return {
        scale: a.scale + (b.scale - a.scale) * t,
        offsetX: a.offsetX + (b.offsetX - a.offsetX) * t,
        offsetY: 0,
      };
    }
  }
  return { scale: last.scale, offsetX: last.offsetX, offsetY: 0 };
}

interface HeroFactProps {
  label: string;
  value: string;
  detail?: string;
}

function HeroFact({ label, value, detail }: HeroFactProps) {
  return (
    <div>
      <p
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.6875rem',
          letterSpacing: '0.25em',
          textTransform: 'uppercase',
          color: 'var(--color-muted-foreground, #a1a1aa)',
          marginBottom: '0.5rem',
        }}
      >
        {label}
      </p>
      <p style={{ fontSize: '0.875rem', lineHeight: 1.45, color: 'var(--color-foreground, #fafafa)' }}>
        {value}
      </p>
      {detail && (
        <p style={{ marginTop: '0.25rem', fontSize: '0.8125rem', color: 'var(--color-muted-foreground, #a1a1aa)' }}>
          {detail}
        </p>
      )}
    </div>
  );
}

export default function HeroSection() {
  const { ref: containerRef, aspect } = useContainerSize();

  const isMobilePortrait = useMediaQuery('(max-width: 640px) and (orientation: portrait)');
  const isTabletPortrait = useMediaQuery('(min-width: 641px) and (max-width: 1024px) and (orientation: portrait)');
  const isShortScreen = useMediaQuery('(max-height: 600px)');
  const isWideHero = useMediaQuery('(min-width: 1152px) and (min-height: 700px)');
  // The rail occupies the right gutter from 1152px up. The heat mark only
  // shifts right where there is room left of it, so the two never overlap.
  const isMarkUnobstructed = useMediaQuery('(min-width: 1900px)');

  const preset = getPreset(aspect);

  const scale = isShortScreen ? Math.max(0.6, preset.scale - 0.15) : preset.scale;
  const offsetX = isWideHero && !isMarkUnobstructed ? Math.min(preset.offsetX, 0.05) : preset.offsetX;
  const offsetY = isMobilePortrait ? -0.5 : isTabletPortrait ? -0.2 : isShortScreen ? -0.4 : preset.offsetY;

  const shaderProps: WoeHeatmapProps = { scale, offsetX, offsetY };
  const githubHref = profileLinks.find((link) => link.kind === 'github')?.href;

  return (
    <section
      ref={containerRef}
      id="hero"
      style={{
        position: 'relative',
        width: '100%',
        height: '100svh',
        overflow: 'hidden',
      }}
    >
      <div style={{ position: 'absolute', inset: 0, zIndex: 0, height: '100%' }} aria-hidden="true">
        <WoeHeatmap {...shaderProps} />
      </div>

      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 10,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'flex-end',
          paddingBottom: isMobilePortrait ? '4rem' : isShortScreen ? '3rem' : '6rem',
          paddingLeft: '1.5rem',
          paddingRight: '1.5rem',
          pointerEvents: 'none',
        }}
      >
        <div style={{ textAlign: 'left', pointerEvents: 'auto', width: '100%', maxWidth: '42rem' }}>
          <p
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: isMobilePortrait ? '0.75rem' : '0.875rem',
              letterSpacing: '0.3em',
              color: 'var(--color-muted-foreground, #a1a1aa)',
              marginBottom: '0.75rem',
            }}
          >
            {cv.title.toUpperCase()} — {cv.locationShort.toUpperCase()}
          </p>

          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: isMobilePortrait ? '1.875rem' : isShortScreen ? '2rem' : '3.75rem',
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: '-0.025em',
              color: 'var(--color-foreground, #fafafa)',
            }}
          >
            {cv.nameLines[0]}
            <br />
            {cv.nameLines[1]}
          </h1>

          <p
            style={{
              marginTop: '1.5rem',
              fontSize: isMobilePortrait ? '1rem' : '1.125rem',
              color: 'var(--color-muted-foreground, #a1a1aa)',
              maxWidth: '32rem',
              lineHeight: 1.625,
            }}
          >
            {cv.heroIntro}
          </p>

          <div style={{ marginTop: '2rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <Button render={<a href="#about" />} style={primaryCtaStyle}>
              Explore
            </Button>
            <Button render={<a href="/cv/" />} style={secondaryCtaStyle}>
              CV
            </Button>
            {githubHref && (
              <Button
                render={
                  <a
                    href={githubHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
                style={secondaryCtaStyle}
              >
                GitHub
              </Button>
            )}
          </div>
        </div>

        {isWideHero && (
          <div
            style={{
              position: 'absolute',
              right: '1.5rem',
              top: '50%',
              transform: 'translateY(-50%)',
              width: '17rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.5rem',
              paddingLeft: '1.25rem',
              borderLeft: '1px solid var(--color-border, #27272a)',
              textAlign: 'left',
            }}
          >
            <HeroFact label="Currently" value={cv.experience[0].role} detail={cv.experience[0].org} />
            <HeroFact label="Focus" value={cv.heroFocus} />
            <HeroFact label="Status" value={cv.availabilityShort} />
          </div>
        )}
      </div>
    </section>
  );
}
