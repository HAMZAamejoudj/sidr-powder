import type { Locale } from '@/i18n/routing';
import type { Article } from '@/lib/content';
import type { CardArticle } from '@/components/blog/ArticleCard';

const tags: Record<Locale, string> = { en: 'en-GB', fr: 'fr-FR', ar: 'ar-MA', es: 'es-ES' };
export const formatDate = (iso: string, locale: Locale) =>
  new Intl.DateTimeFormat(tags[locale], { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }).format(new Date(iso));

export function toCard(a: Article, locale: Locale, catLabel: (c: string) => string, readLabel: (m: number) => string): CardArticle {
  return { slug: a.slug, title: a.title, excerpt: a.excerpt, image: a.image, categoryLabel: catLabel(a.category), readingLabel: readLabel(a.readingMinutes), dateLabel: formatDate(a.published, locale) };
}
