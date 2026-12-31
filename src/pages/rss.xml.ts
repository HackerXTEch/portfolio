/**
 * RSS feed for the blog. v1 had none.
 *
 * Sorted newest first. One v1 post (blog-sandboxing-test-runs) carries no
 * publish date; it is included without a pubDate rather than dropped or given
 * a fabricated one, and sorts last.
 */
import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { posts, type BlogPost } from '../data/posts';
import { SITE_URL } from '../lib/schema';

export async function GET(context: APIContext) {
  // Annotated rather than inferred: `posts` is `as const`, so every field has
  // a literal type and `post.ogTitle ?? post.title` narrows the fallback to
  // `never`. Widening to the interface restores the intended optionality.
  const sorted: BlogPost[] = [...posts].sort((a, b) => {
    if (!a.publishedTime) return 1;
    if (!b.publishedTime) return -1;
    return Date.parse(b.publishedTime) - Date.parse(a.publishedTime);
  });

  return rss({
    title: 'Shubhangi Raj — Blog',
    description:
      'Simple notes by Shubhangi Raj on certificates, workshops, internships, and full-stack projects.',
    site: `${SITE_URL.replace(/\/+$/, '')}/`,
    trailingSlash: false,
    items: sorted.map((post) => ({
      title: post.ogTitle ?? post.title,
      description: post.ogDescription ?? post.description,
      link: post.slug,
      ...(post.publishedTime ? { pubDate: new Date(post.publishedTime) } : {}),
      ...(post.jsonLd?.keywords
        ? { categories: post.jsonLd.keywords.split(',').map((k) => k.trim()) }
        : {}),
    })),
    customData: '<language>en</language>',
  });
}
