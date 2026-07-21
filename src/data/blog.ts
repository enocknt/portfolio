const DEVTO_USERNAME = 'enocknt';
const FEED_URL = `https://dev.to/api/articles?username=${DEVTO_USERNAME}&per_page=25`;

export type BlogPost = {
  title: string;
  link: string;
  pubDate: Date;
  excerpt: string;
  categories: string[];
};

type DevToArticle = {
  title: string;
  url: string;
  published_at: string;
  description: string;
  tag_list: string[];
};

function excerptFrom(text: string, maxLength = 200): string {
  const trimmed = text.trim();
  if (trimmed.length <= maxLength) return trimmed;
  return `${trimmed.slice(0, maxLength).trimEnd()}…`;
}

let cached: Promise<BlogPost[]> | null = null;

// Reads directly from the public dev.to API at build time — the site never stores post
// content itself, it just mirrors whatever is published on dev.to.
export function getBlogPosts(): Promise<BlogPost[]> {
  if (!cached) cached = fetchBlogPosts();
  return cached;
}

// Failures here intentionally break the build. Returning an empty list instead would
// silently publish a site whose blog section looks like nothing was ever written.
async function fetchBlogPosts(): Promise<BlogPost[]> {
  // dev.to's CDN keys this endpoint on Accept-Encoding and its gzip variant can be
  // served badly stale (hours old), which silently yields an empty post list. Asking
  // for an uncompressed response hits the variant that actually gets revalidated.
  const res = await fetch(FEED_URL, { headers: { 'Accept-Encoding': 'identity' } });
  if (!res.ok) throw new Error(`[blog] dev.to API responded with ${res.status}`);

  const articles: DevToArticle[] = await res.json();
  if (articles.length === 0) {
    throw new Error(
      `[blog] dev.to returned no articles for "${DEVTO_USERNAME}". Refusing to build, ` +
        'since publishing an empty blog would hide every post. This is almost always a ' +
        'transient API or CDN problem — retry the build. If the account genuinely has no ' +
        'posts yet, remove this check.'
    );
  }

  return articles
    .map((article) => ({
      title: article.title,
      link: article.url,
      pubDate: new Date(article.published_at),
      excerpt: excerptFrom(article.description ?? ''),
      categories: Array.isArray(article.tag_list) ? article.tag_list : []
    }))
    .sort((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf());
}
