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

async function fetchBlogPosts(): Promise<BlogPost[]> {
  try {
    const res = await fetch(FEED_URL);
    if (!res.ok) throw new Error(`dev.to API responded with ${res.status}`);
    const articles: DevToArticle[] = await res.json();
    return articles
      .map((article) => ({
        title: article.title,
        link: article.url,
        pubDate: new Date(article.published_at),
        excerpt: excerptFrom(article.description ?? ''),
        categories: Array.isArray(article.tag_list) ? article.tag_list : []
      }))
      .sort((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf());
  } catch (error) {
    console.warn('[blog] failed to fetch dev.to articles:', error);
    return [];
  }
}
