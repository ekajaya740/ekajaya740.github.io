import type { APIRoute } from 'astro';
import { cv } from '@/data/cv';

export const GET: APIRoute = ({ site: configuredSite }) => {
  const site = (configuredSite?.toString() ?? 'https://workofekajaya.com').replace(/\/$/, '');
  const sameAs = cv.links.filter((link) => link.label !== cv.website);

  const lines = [
    `# ${cv.name} — ${cv.title}`,
    '',
    '## Overview',
    cv.summary,
    '',
    '## Key Pages',
    `- Home: ${site}`,
    `- CV: ${site}/cv`,
    `- Work: ${site}/work`,
    `- Blog: ${site}/blog`,
    `- RSS Feed: ${site}/rss.xml`,
    '',
    '## Contact',
    `- Email: ${cv.email}`,
    ...sameAs.map((link) => `- ${link.label}: ${link.href}`),
    '',
    '## Expertise',
    ...cv.skills.map((group) => `- ${group.category}: ${group.items.join(', ')}`),
    '',
    '## Languages',
    ...cv.languages.map((language) => `- ${language}`),
    '',
    '## Experience Highlights',
    ...cv.experience.map((job) => `- ${job.role} at ${job.org} (${job.period})`),
    '',
    '## Notable Projects',
    ...cv.projects.map((project) => `- ${project.name}: ${project.description}`),
    '',
    '## Education',
    `- ${cv.education.degree}, ${cv.education.school} (GPA ${cv.education.gpa}, ${cv.education.period})`,
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
