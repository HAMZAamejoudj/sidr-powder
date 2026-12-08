import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { buildMetadata, localizedUrl } from '@/lib/seo/metadata';
import { loadPage } from '@/lib/content';
import type { Locale } from '@/i18n/routing';

type P = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'legal.privacy' });
  return buildMetadata({ locale, href: '/privacy-policy', title: t('title'), description: t('description') });
}

export default async function LegalPage({ params }: P) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('legal.privacy');
  const nav = await getTranslations('nav');
  const doc = loadPage(locale, 'privacy');
  return (
    <section className="container-x pb-24 pt-32 md:pt-40">
      <Breadcrumbs label={nav('breadcrumb')} items={[{ name: nav('home'), href: '/', url: localizedUrl(locale, '/') }, { name: t('title'), url: localizedUrl(locale, '/privacy-policy') }]} />
      <div className="mx-auto mt-10 max-w-3xl">
        <h1 className="headline text-h1">{t('title')}</h1>
        <div className="prose-sidr mt-10" dangerouslySetInnerHTML={{ __html: doc.html }} />
      </div>
    </section>
  );
}
