import { cv } from '@/data/cv';

export type ProfileKind = 'github' | 'linkedin' | 'profill' | 'other';

export interface ProfileLink {
  label: string;
  href: string;
  kind: ProfileKind;
}

const HOST_META: Record<string, { label: string; kind: ProfileKind }> = {
  'github.com': { label: 'GitHub', kind: 'github' },
  'linkedin.com': { label: 'LinkedIn', kind: 'linkedin' },
  'profill.link': { label: 'Profill.link', kind: 'profill' },
};

// Derived from cv.links so the footer, contact buttons, and hero links cannot
// drift from the single profile source. The website entry is the site itself.
export const profileLinks: ProfileLink[] = cv.links
  .filter((link) => link.href !== `https://${cv.website}`)
  .map((link) => {
    const host = new URL(link.href).hostname.replace(/^www\./, '');
    const meta = HOST_META[host];
    return {
      label: meta?.label ?? link.label,
      href: link.href,
      kind: meta?.kind ?? 'other',
    };
  });
