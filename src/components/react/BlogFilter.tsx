import { Tabs, TabsList, TabsPanel, TabsTab } from '@ui-sdk/react/tabs';

export type BlogPostSummary = {
  id: string;
  title: string;
  description: string;
  date: string;
  dateTime: string;
  tags: string[];
};

function PostList({ posts }: { posts: BlogPostSummary[] }) {
  if (posts.length === 0) {
    return <p className="text-sm text-muted-foreground">No posts in this topic yet.</p>;
  }

  return (
    <ul className="space-y-10">
      {posts.map((post) => (
        <li key={post.id}>
          <article>
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
              <h2 className="font-[family-name:var(--font-display)] text-xl md:text-2xl font-bold text-foreground text-balance">
                <a
                  href={`/blog/${post.id}/`}
                  className="hover:text-accent transition-colors underline-offset-4 decoration-accent/50 hover:underline"
                >
                  {post.title}
                </a>
              </h2>
              <time dateTime={post.dateTime} className="font-mono text-xs text-muted-foreground">
                {post.date}
              </time>
            </div>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed text-pretty">
              {post.description}
            </p>
            {post.tags.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-1 text-[10px] font-mono border border-border rounded-full text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </article>
        </li>
      ))}
    </ul>
  );
}

export function BlogFilter({ posts }: { posts: BlogPostSummary[] }) {
  const tags = ['all', ...Array.from(new Set(posts.flatMap((post) => post.tags))).sort()];

  return (
    <Tabs defaultValue="all">
      <TabsList aria-label="Filter posts by topic" className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <TabsTab
            key={tag}
            value={tag}
            className="px-3 py-2 min-h-[36px] font-mono text-[10px] tracking-[0.2em] uppercase border border-border rounded-full text-muted-foreground transition-colors hover:border-accent hover:text-accent data-selected:border-accent data-selected:text-accent data-selected:bg-secondary"
          >
            {tag === 'all' ? 'All' : tag}
          </TabsTab>
        ))}
      </TabsList>

      {tags.map((tag) => (
        <TabsPanel key={tag} value={tag} className="pt-10">
          <PostList
            posts={tag === 'all' ? posts : posts.filter((post) => post.tags.includes(tag))}
          />
        </TabsPanel>
      ))}
    </Tabs>
  );
}
