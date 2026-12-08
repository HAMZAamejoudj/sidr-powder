import { facts } from '@/content/business-facts';
import { SITE_URL } from '@/content/site';

export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}

/** Only owner-confirmed or previously-published contact facts are used. No ratings, prices or certifications. */
export function organizationLd(description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORG_ID,
    name: facts.brandName.value,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/images/brand/og-default.jpg`,
    description,
    email: facts.email.value,
    telephone: facts.phone.value,
    address: { '@type': 'PostalAddress', addressCountry: 'MA' },
    sameAs: Object.values(facts.social.value),
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: facts.email.value,
        telephone: facts.phone.value,
        availableLanguage: ['English', 'French', 'Arabic', 'Spanish'],
      },
    ],
  };
}

export function websiteLd(locale: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: 'Sidr Powder',
    inLanguage: locale,
    publisher: { '@id': ORG_ID },
  };
}

export function breadcrumbLd(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: it.url })),
  };
}

export function webPageLd(opts: { url: string; name: string; description: string; locale: string; type?: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': opts.type || 'WebPage',
    '@id': `${opts.url}#webpage`,
    url: opts.url,
    name: opts.name,
    description: opts.description,
    inLanguage: opts.locale,
    isPartOf: { '@id': WEBSITE_ID },
    publisher: { '@id': ORG_ID },
  };
}
