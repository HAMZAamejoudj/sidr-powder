import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ArrowUpRight } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { Img } from '@/components/ui/Img';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { RichHeadline } from '@/components/ui/RichHeadline';
import { Toc } from '@/components/blog/Toc';
import { ArticleCard } from '@/components/blog/ArticleCard';
import { CtaBand } from '@/components/sections/CtaBand';
import { buildMetadata, localizedUrl } from '@/lib/seo/metadata';
import { JsonLd, webPageLd } from '@/lib/seo/jsonld';
import { loadPage, getArticleById } from '@/lib/content';
import { toCard, formatDate } from '@/lib/i18n/format';
import { product } from '@/content/products';
import { CONTENT_REVIEWED } from '@/content/site';
import type { Locale } from '@/i18n/routing';

type P = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'benefits.meta' });
  return buildMetadata({ locale, href: '/benefits', title: t('title'), description: t('description'), image: '/images/botanical/sidr-leaves.jpg' });
}

const RELATED = ['sidr-powder-hair-evidence', 'how-to-use-sidr-powder', 'sidr-vs-henna'];

export default async function BenefitsPage({ params }: P) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('benefits');
  const nav = await getTranslations('nav');
  const img = await getTranslations('images');
  const blog = await getTranslations('blogList');
  const doc = loadPage(locale, 'benefits');
  const url = localizedUrl(locale, '/benefits');
  const related = RELATED.map((id) => getArticleById(locale, id)).filter(Boolean);

  return (
    <>
      <section className="container-x pt-32 md:pt-40">
        <Breadcrumbs label={nav('breadcrumb')} items={[{ name: nav('home'), href: '/', url: localizedUrl(locale, '/') }, { name: nav('benefits'), url }]} />
        <div className="mt-8 max-w-4xl">
          <p className="eyebrow">{t('eyebrow')}</p>
          <h1 className="headline mt-4 text-h1"><RichHeadline text={t('title')} /></h1>
          <p className="mt-6 text-lead text-muted">{t('intro')}</p>
          <p className="mt-6 text-sm text-muted">{t('reviewed', { date: formatDate(CONTENT_REVIEWED, locale) })}</p>
        </div>
        <Img slot="leaves" alt={img('leaves')} priority sizes="100vw" className="mt-12 aspect-[21/9] rounded-[2rem]" />
      </section>

      <section className="container-x section-tight">
        <div className="grid gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-3 lg:sticky lg:top-28 lg:self-start">
            <Toc headings={doc.headings} title={t('toc')} />
            <div className="mt-10 rounded-3xl border border-line bg-surface p-6">
              <p className="text-sm font-semibold text-ink">{t('asideTitle')}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{t('asideText')}</p>
              <Link href={{ pathname: '/products/[slug]', params: { slug: product.slug } }} className="link-arrow mt-4 text-sm">{t('asideCta')} <ArrowUpRight size={14} aria-hidden className="rtl:-scale-x-100" /></Link>
            </div>
          </aside>
          <article className="prose-sidr min-w-0 lg:col-span-8 lg:col-start-5" dangerouslySetInnerHTML={{ __html: doc.html }} />
        </div>
      </section>

      {related.length > 0 && (
        <section className="container-x section-tight rule" aria-labelledby="rel-h">
          <h2 id="rel-h" className="headline text-h2">{t('relatedTitle')}</h2>
          <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((a) => <ArticleCard key={a!.id} a={toCard(a!, locale, (c) => blog(`categories.${c}`), (m) => blog('readingTime', { m }))} />)}
          </div>
        </section>
      )}
      <CtaBand />
      <JsonLd data={{ ...webPageLd({ url, name: t('meta.title'), description: t('meta.description'), locale }), dateModified: CONTENT_REVIEWED, about: { '@type': 'Thing', name: 'Ziziphus lotus' } }} />
    </>
  );
}
