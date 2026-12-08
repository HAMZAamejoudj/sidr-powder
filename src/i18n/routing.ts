import { defineRouting } from 'next-intl/routing';

export const locales = ['en', 'fr', 'ar', 'es'] as const;
export type Locale = (typeof locales)[number];

export const routing = defineRouting({
  locales,
  defaultLocale: 'en',
  // English lives at the root (/), others under /fr, /ar, /es.
  localePrefix: 'as-needed',
  // No automatic redirects: every URL always serves the same language (crawler-safe).
  localeDetection: false,
  pathnames: {
    '/': '/',
    '/products': { en: '/products', fr: '/produits', ar: '/products', es: '/productos' },
    '/products/[slug]': { en: '/products/[slug]', fr: '/produits/[slug]', ar: '/products/[slug]', es: '/productos/[slug]' },
    '/private-label': { en: '/private-label', fr: '/marque-blanche', ar: '/private-label', es: '/marca-blanca' },
    '/benefits': { en: '/benefits', fr: '/bienfaits', ar: '/benefits', es: '/beneficios' },
    '/blog': '/blog',
    '/blog/[slug]': '/blog/[slug]',
    '/contact': { en: '/contact', fr: '/contact', ar: '/contact', es: '/contacto' },
    '/privacy-policy': { en: '/privacy-policy', fr: '/politique-de-confidentialite', ar: '/privacy-policy', es: '/politica-de-privacidad' },
    '/terms': { en: '/terms', fr: '/conditions-generales', ar: '/terms', es: '/terminos-y-condiciones' },
  },
});

export type AppPathname = keyof typeof routing.pathnames;
export const isRtl = (locale: string) => locale === 'ar';
