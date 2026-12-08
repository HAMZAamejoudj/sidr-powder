import type { Metadata } from 'next';
import { getPathname } from '@/i18n/navigation';
import { routing, type Locale } from '@/i18n/routing';
import { SITE_URL, ALLOW_INDEXING } from '@/content/site';

type Href = Parameters<typeof getPathname>[0]['href'];

export const ogLocale: Record<Locale, string> = { en: 'en_US', fr: 'fr_FR', ar: 'ar_MA', es: 'es_ES' };

export function absolute(path: string) {
  return path === '/' ? SITE_URL : `${SITE_URL}${path}`;
}

export function localizedUrl(locale: Locale, href: Href) {
  return absolute(getPathname({ locale, href }));
}

/** Per-locale URLs for an href (or explicit per-locale hrefs when slugs differ, e.g. articles). */
export function alternatesFor(href: Href | Record<Locale, Href>) {
  const languages: Record<string, string> = {};
  for (const l of routing.locales) {
    const h = typeof href === 'object' && 'en' in (href as object) ? (href as Record<Locale, Href>)[l] : (href as Href);
    languages[l] = localizedUrl(l, h);
  }
  languages['x-default'] = languages.en;
  return languages;
}

export function buildMetadata(opts: {
  locale: Locale;
  href: Href | Record<Locale, Href>;
  title: string;
  description: string;
  image?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
  noindex?: boolean;
}): Metadata {
  const languages = alternatesFor(opts.href);
  const canonical = languages[opts.locale];
  const image = absolute(opts.image || '/images/brand/og-default.jpg');
  const index = ALLOW_INDEXING && !opts.noindex;
  return {
    title: opts.title,
    description: opts.description,
    alternates: { canonical, languages },
    robots: index ? { index: true, follow: true } : { index: false, follow: !opts.noindex },
    openGraph: {
      type: opts.type || 'website',
      url: canonical,
      title: opts.title,
      description: opts.description,
      siteName: 'Sidr Powder',
      locale: ogLocale[opts.locale],
      alternateLocale: routing.locales.filter((l) => l !== opts.locale).map((l) => ogLocale[l]),
      images: [{ url: image, width: 1200, height: 630 }],
      ...(opts.publishedTime ? { publishedTime: opts.publishedTime, modifiedTime: opts.modifiedTime } : {}),
    },
    twitter: { card: 'summary_large_image', title: opts.title, description: opts.description, images: [image] },
  };
}
