import { cv } from '@/data/cv';
import { profileLinks } from '@/lib/profile-links';
import { campaignUrl } from '@/lib/utm';

export interface NavLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface SiteNavigation {
  sections: NavLink[];
  pages: NavLink[];
  socials: NavLink[];
}

// Shared by the site navbar and footer. Section links stay on the current page
// only on the homepage; everywhere else they point back to the homepage anchors.
export function siteNavigation(pathname: string): SiteNavigation {
  const isHome = pathname === '/';
  const section = (hash: string) => (isHome ? hash : `/${hash}`);

  return {
    sections: [
      { label: 'About', href: section('#about') },
      { label: 'Experience', href: section('#experience') },
      { label: 'Projects', href: section('#projects') },
      { label: 'Skills', href: section('#skills') },
      { label: 'Contact', href: section('#contact') },
    ],
    pages: [
      { label: 'Work', href: '/work/' },
      { label: 'Blog', href: '/blog/' },
      { label: 'CV', href: '/cv/' },
    ],
    socials: [
      ...profileLinks.map((link) => ({
        label: link.label,
        href: link.kind === 'profill' ? campaignUrl(link.href, 'footer', 'profill') : link.href,
        external: true,
      })),
      { label: 'Email', href: `mailto:${cv.email}` },
    ],
  };
}
