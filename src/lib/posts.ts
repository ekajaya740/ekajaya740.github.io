import { getCollection } from 'astro:content';

type GetPostsOptions = {
  includeDrafts?: boolean;
};

/**
 * Blog entries, newest first. Drafts are excluded unless `includeDrafts` is set
 * (the blog route passes `import.meta.env.DEV` so drafts render locally only).
 */
export async function getPosts({ includeDrafts = false }: GetPostsOptions = {}) {
  const posts = await getCollection('blog');
  return posts
    .filter((post) => includeDrafts || !post.data.draft)
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}
