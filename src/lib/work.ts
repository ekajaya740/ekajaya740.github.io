import { getCollection } from 'astro:content';

type GetWorkOptions = {
  includeDrafts?: boolean;
};

/**
 * Work entries, in editorial order. Drafts are excluded unless `includeDrafts`
 * is set (the work route passes `import.meta.env.DEV` so drafts render locally).
 */
export async function getWork({ includeDrafts = false }: GetWorkOptions = {}) {
  const entries = await getCollection('work');
  return entries
    .filter((entry) => includeDrafts || !entry.data.draft)
    .sort((a, b) => a.data.order - b.data.order);
}
