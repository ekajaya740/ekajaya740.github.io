import type { APIRoute } from 'astro';
import { getPosts } from '@/lib/posts';
import { getWork } from '@/lib/work';

const escapeXml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

type SitemapEntry = {
  loc: string;
  lastmod?: string;
  changefreq: 'daily' | 'weekly' | 'monthly' | 'yearly';
  priority: string;
};

export const GET: APIRoute = async ({ site }) => {
  const base = site ?? new URL('https://workofekajaya.com');
  const posts = await getPosts();
  const work = await getWork();

  const entries: SitemapEntry[] = [
    { loc: '/', changefreq: 'weekly', priority: '1.0' },
    { loc: '/cv/', changefreq: 'monthly', priority: '0.9' },
    { loc: '/work/', changefreq: 'monthly', priority: '0.8' },
    { loc: '/blog/', changefreq: 'weekly', priority: '0.8' },
    ...posts.map((post) => ({
      loc: `/blog/${post.id}/`,
      lastmod: (post.data.updatedDate ?? post.data.pubDate).toISOString(),
      changefreq: 'monthly' as const,
      priority: '0.7',
    })),
    ...work.map((entry) => ({
      loc: `/work/${entry.id}/`,
      changefreq: 'monthly' as const,
      priority: '0.7',
    })),
  ];

  const body = entries
    .map((entry) =>
      [
        '  <url>',
        `    <loc>${escapeXml(new URL(entry.loc, base).toString())}</loc>`,
        entry.lastmod ? `    <lastmod>${entry.lastmod}</lastmod>` : null,
        `    <changefreq>${entry.changefreq}</changefreq>`,
        `    <priority>${entry.priority}</priority>`,
        '  </url>',
      ]
        .filter(Boolean)
        .join('\n'),
    )
    .join('\n');

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`,
    {
      headers: { 'Content-Type': 'application/xml; charset=utf-8' },
    },
  );
};
