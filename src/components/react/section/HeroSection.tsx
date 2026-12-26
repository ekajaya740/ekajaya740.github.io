import { useEffect, useRef, useState, type CSSProperties, type FocusEvent, type KeyboardEvent, type MouseEvent } from 'react';
import { ArrowRight, Menu as MenuIcon } from 'lucide-react';
import { Button } from '@ui-sdk/react/button';
import { WoeHeatmap, type WoeHeatmapProps } from '../shaders/WoeHeatmap';
import { useMediaQuery } from '../../../hooks/useMediaQuery';
import { useContainerSize } from '../../../hooks/useContainerSize';
import { cv } from '@/data/cv';
import { profileLinks } from '@/lib/profile-links';
import { siteNavigation } from '@/lib/navigation';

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
  href: string;
  action: string;
}

function HeroFact({ label, value, detail, href, action }: HeroFactProps) {
  return (
    <a
      href={href}
      className="group block border-l border-border pb-6 pl-5 transition-colors duration-150 last:pb-0 hover:border-accent focus-visible:border-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground active:border-foreground"
    >
      <span className="flex items-center justify-between gap-4">
        <span className="font-mono text-[0.6875rem] tracking-[0.25em] text-muted-foreground uppercase transition-colors duration-150 group-hover:text-foreground group-focus-visible:text-foreground">
          {label}
        </span>
        <ArrowRight
          aria-hidden="true"
          className="h-3.5 w-3.5 shrink-0 text-muted-foreground transition-colors duration-150 group-hover:text-accent group-focus-visible:text-accent"
          strokeWidth={1.5}
        />
      </span>
      <span className="mt-2 block text-sm leading-[1.45] text-foreground">
        {value}
      </span>
      {detail && (
        <span className="mt-1 block text-[0.8125rem] text-muted-foreground">
          {detail}
        </span>
      )}
      <span className="sr-only"> — {action}</span>
    </a>
  );
}

const HERO_HOVER_QUERY = '(hover: hover) and (pointer: fine) and (min-width: 768px)';
const { sections: heroMenuSections, pages: heroMenuPages } = siteNavigation('/');

function HeroMenu() {
  const [open, setOpen] = useState(false);
  const [siteMenuOpen, setSiteMenuOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const canHover = useMediaQuery(HERO_HOVER_QUERY);
  const hoverPointer = () =>
    typeof window !== 'undefined' && window.matchMedia(HERO_HOVER_QUERY).matches;

  useEffect(() => {
    const onState = (event: Event) => {
      if (event instanceof CustomEvent && typeof event.detail?.open === 'boolean') {
        setSiteMenuOpen(event.detail.open);
      }
    };
    document.addEventListener('site-menu:state', onState);
    return () => document.removeEventListener('site-menu:state', onState);
  }, []);

  const handleMouseEnter = () => {
    if (hoverPointer()) setOpen(true);
  };

  const handleMouseLeave = () => {
    if (!hoverPointer()) return;
    const active = document.activeElement;
    if (
      active instanceof HTMLElement &&
      containerRef.current?.contains(active) &&
      active.matches(':focus-visible')
    ) {
      return;
    }
    setOpen(false);
  };

  const handleFocus = (event: FocusEvent<HTMLDivElement>) => {
    if (!hoverPointer()) return;
    const from = event.relatedTarget;
    if (from instanceof Node && event.currentTarget.contains(from)) return;
    setOpen(true);
  };

  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(false);
  };

  const handleMouseDown = (event: MouseEvent<HTMLButtonElement>) => {
    if (hoverPointer()) event.preventDefault();
  };

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (!hoverPointer()) {
      document.dispatchEvent(
        new CustomEvent('site-menu:open', { detail: { trigger: event.currentTarget } }),
      );
      return;
    }
    if (event.detail === 0) {
      setOpen((value) => !value);
    } else {
      setOpen(true);
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'Escape' || !open) return;
    event.stopPropagation();
    setOpen(false);
    containerRef.current?.querySelector<HTMLButtonElement>('#hero-menu-trigger')?.focus();
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocus={handleFocus}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
      className={`flex h-12 flex-row-reverse items-stretch rounded-md border bg-background/85 backdrop-blur-md transition-colors duration-150 ${
        open ? 'border-accent' : 'border-border'
      }`}
      style={{
        position: 'absolute',
        top: '1.5rem',
        right: '1.5rem',
        zIndex: 20,
        pointerEvents: 'auto',
      }}
    >
      <Button
        id="hero-menu-trigger"
        type="button"
        className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
        aria-label="Menu"
        aria-haspopup={canHover ? 'menu' : 'dialog'}
        aria-controls={canHover ? 'hero-menu' : 'site-menu'}
        aria-expanded={canHover ? open : siteMenuOpen}
        onMouseDown={handleMouseDown}
        onClick={handleClick}
        style={{
          border: 'none',
          borderLeft: open ? '1px solid var(--color-border)' : 'none',
          borderRadius: 0,
          backgroundColor: 'transparent',
          padding: '0 1rem',
          height: '100%',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'inherit',
          cursor: 'pointer',
        }}
      >
        <MenuIcon size={18} strokeWidth={2} aria-hidden="true" />
      </Button>

      <div
        id="hero-menu"
        aria-hidden={!open}
        inert={!open}
        style={{
          display: 'grid',
          gridTemplateColumns: open ? '1fr' : '0fr',
          transition: 'grid-template-columns 180ms cubic-bezier(0.22, 1, 0.36, 1), opacity 150ms ease',
          opacity: open ? 1 : 0,
        }}
      >
        <div style={{ overflow: 'hidden', minWidth: 0 }}>
          <ul
            style={{
              display: 'flex',
              alignItems: 'center',
              height: '100%',
              paddingLeft: '1.25rem',
              paddingRight: '0.5rem',
              gap: '1.25rem',
              whiteSpace: 'nowrap',
            }}
          >
            {heroMenuSections.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="font-mono text-[11px] tracking-[0.15em] text-muted-foreground uppercase transition-colors duration-150 hover:text-foreground focus-visible:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li aria-hidden="true" className="h-4 w-px shrink-0 bg-border" />
            {heroMenuPages.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="font-mono text-[11px] tracking-[0.15em] text-muted-foreground uppercase transition-colors duration-150 hover:text-foreground focus-visible:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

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

      <HeroMenu />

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

          <div style={{ marginTop: '2rem', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1rem' }}>
            <Button
              render={<a href="#about" />}
              className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
              style={primaryCtaStyle}
            >
              Explore
            </Button>
            <Button
              render={<a href="/cv/" />}
              className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
              style={secondaryCtaStyle}
            >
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
                className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                style={secondaryCtaStyle}
              >
                GitHub
              </Button>
            )}
          </div>
        </div>

        {isWideHero && (
          <nav
            aria-label="Hero quick links"
            style={{
              position: 'absolute',
              right: '1.5rem',
              top: '50%',
              transform: 'translateY(-50%)',
              width: '17rem',
              display: 'flex',
              flexDirection: 'column',
              textAlign: 'left',
              pointerEvents: 'auto',
            }}
          >
            <HeroFact
              label="Currently"
              value={cv.experience[0].role}
              detail={cv.experience[0].org}
              href="#experience"
              action="View experience"
            />
            <HeroFact label="Focus" value={cv.heroFocus} href="#projects" action="View projects" />
            <HeroFact label="Status" value={cv.availabilityShort} href="#contact" action="Get in touch" />
          </nav>
        )}
      </div>
    </section>
  );
}
