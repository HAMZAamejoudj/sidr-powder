import type { MetadataRoute } from 'next';
import { routing, type Locale } from '@/i18n/routing';
import { alternatesFor } from '@/lib/seo/metadata';
import { getArticles, articleSlugs } from '@/lib/content';
import { product } from '@/content/products';
import { CONTENT_REVIEWED } from '@/content/site';

type Href = Parameters<typeof alternatesFor>[0];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];
  const add = (href: Href, lastModified: string) => {
    const languages = alternatesFor(href);
    for (const l of routing.locales) {
      entries.push({ url: languages[l], lastModified, alternates: { languages } });
    }
  };
  for (const p of ['/', '/products', '/private-label', '/benefits', '/blog', '/contact', '/privacy-policy', '/terms'] as const) add(p, CONTENT_REVIEWED);
  add({ pathname: '/products/[slug]', params: { slug: product.slug } }, CONTENT_REVIEWED);
  for (const a of getArticles('en')) {
    const s = articleSlugs(a.id);
    add(Object.fromEntries(routing.locales.map((l) => [l, { pathname: '/blog/[slug]', params: { slug: s[l] } }])) as Record<Locale, Href> as never, a.updated);
  }
  return entries;
}
