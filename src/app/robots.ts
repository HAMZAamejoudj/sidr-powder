import type { MetadataRoute } from 'next';
import { SITE_URL, ALLOW_INDEXING } from '@/content/site';

export default function robots(): MetadataRoute.Robots {
  if (!ALLOW_INDEXING) {
    // Staging / preview deployments: never indexed.
    return { rules: [{ userAgent: '*', disallow: '/' }] };
  }
  return {
    // AI crawlers (GPTBot, OAI-SearchBot, PerplexityBot, Google-Extended, ClaudeBot…) are allowed by default.
    // To opt out of AI training while staying in AI search, add disallow rules for training-only agents here.
    rules: [{ userAgent: '*', allow: '/', disallow: ['/api/'] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
