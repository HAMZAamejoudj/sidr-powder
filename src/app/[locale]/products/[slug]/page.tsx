import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ArrowUpRight, FileText, AlertTriangle, Package } from 'lucide-react';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { Link } from '@/i18n/navigation';
import { Gallery } from '@/components/products/Gallery';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Faq } from '@/components/ui/Faq';
import { ArticleCard } from '@/components/blog/ArticleCard';
import { CtaBand } from '@/components/sections/CtaBand';
import { buildMetadata, localizedUrl } from '@/lib/seo/metadata';
import { JsonLd, ORG_ID } from '@/lib/seo/jsonld';
import { product, productSlugs } from '@/content/products';
import { images } from '@/content/images';
import { whatsappUrl } from '@/content/business-facts';
import { SITE_URL } from '@/content/site';
import { getArticleById } from '@/lib/content';
import { toCard } from '@/lib/i18n/format';
import { routing, type Locale } from '@/i18n/routing';

type P = { params: Promise<{ locale: Locale; slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return routing.locales.flatMap((locale) => productSlugs.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { locale, slug } = await params;
  if (slug !== product.slug) return {};
  const t = await getTranslations({ locale, namespace: 'product.meta' });
  return buildMetadata({ locale, href: { pathname: '/products/[slug]', params: { slug } }, title: t('title'), description: t('description'), image: images.product.src });
}

const RELATED = ['what-is-sidr-powder', 'evaluate-sidr-powder-quality', 'buying-sidr-powder-in-bulk'];

export default async function ProductPage({ params }: P) {
  const { locale, slug } = await params;
  if (slug !== product.slug) notFound();
  setRequestLocale(locale);
  const t = await getTranslations('product');
  const nav = await getTranslations('nav');
  const img = await getTranslations('images');
  const blog = await getTranslations('blogList');
  const href = { pathname: '/products/[slug]' as const, params: { slug } };
  const url = localizedUrl(locale, href);
  const spec = t.raw('specs') as { k: string; v: string }[];
  const related = RELATED.map((id) => getArticleById(locale, id)).filter(Boolean);
  const sections = t.raw('sections') as { id: string; title: string; paragraphs: string[]; list?: string[] }[];

  return (
    <>
      <section className="container-x pt-32 md:pt-40">
        <Breadcrumbs label={nav('breadcrumb')} items={[
          { name: nav('home'), href: '/', url: localizedUrl(locale, '/') },
          { name: nav('products'), href: '/products', url: localizedUrl(locale, '/products') },
          { name: t('name'), url },
        ]} />
        <div className="mt-8 grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Gallery slots={product.gallery} alts={product.gallery.map((g) => img(g))} label={t('galleryLabel')} />
          </div>
          <div>
            <p className="eyebrow">{t('eyebrow')}</p>
            <h1 className="mt-4 text-h1 font-semibold leading-tight text-ink">{t('name')}</h1>
            <p className="mt-2 text-lg italic text-muted">{product.botanicalName} · {product.family}</p>
            <p className="mt-6 text-lead text-muted">{t('lead')}</p>

            <dl className="mt-9 divide-y divide-line border-y border-line text-[0.9375rem]">
              {spec.map((r) => (
                <div key={r.k} className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-4 py-3.5">
                  <dt className="font-semibold text-ink">{r.k}</dt><dd className="text-muted">{r.v}</dd>
                </div>
              ))}
            </dl>

            <h2 className="mt-10 text-lg font-semibold text-ink">{t('formatsTitle')}</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-3">
              {(['bulk', 'retail', 'privateLabel'] as const).map((f) => (
                <li key={f} className="rounded-2xl border border-line bg-surface p-4">
                  <Package size={18} strokeWidth={1.5} className="text-brand" aria-hidden />
                  <p className="mt-2 font-semibold text-ink">{t(`formats.${f}.name`)}</p>
                  <p className="mt-1 text-sm text-muted">{t(`formats.${f}.moq`)}</p>
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/contact" className="btn btn-primary">{t('quoteCta')} <ArrowUpRight size={16} aria-hidden className="rtl:-scale-x-100" /></Link>
              <a href={whatsappUrl(t('waText'))} className="btn btn-secondary" rel="noopener"><WhatsAppIcon size={16} />WhatsApp</a>
            </div>
            <p className="mt-4 flex gap-2 text-sm text-muted"><FileText size={16} strokeWidth={1.5} className="mt-0.5 shrink-0" aria-hidden />{t('docsNote')}</p>
          </div>
        </div>
      </section>

      <section className="container-x section" aria-label={t('detailsLabel')}>
        <div className="grid gap-12 lg:grid-cols-12">
          <nav className="lg:col-span-3 lg:sticky lg:top-28 lg:self-start" aria-label={t('onThisPage')}>
            <p className="text-sm font-semibold text-ink">{t('onThisPage')}</p>
            <ul className="mt-4 space-y-2 border-s border-line text-sm">
              {sections.map((s) => <li key={s.id}><a href={`#${s.id}`} className="-ms-px block border-s border-transparent ps-4 text-muted hover:border-brand hover:text-ink">{s.title}</a></li>)}
            </ul>
          </nav>
          <div className="space-y-14 lg:col-span-8 lg:col-start-5">
            {sections.map((s) => (
              <section key={s.id} id={s.id} className="scroll-mt-28" aria-labelledby={`${s.id}-h`}>
                <h2 id={`${s.id}-h`} className="text-h3 font-semibold text-ink">{s.title}</h2>
                <div className="mt-4 space-y-4 leading-relaxed text-muted">
                  {s.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
                  {s.list && <ul className="space-y-2">{s.list.map((li) => <li key={li} className="flex gap-3"><span className="mt-2.5 h-1 w-3 shrink-0 bg-brand" aria-hidden />{li}</li>)}</ul>}
                </div>
                {s.id === 'precautions' && (
                  <p className="mt-5 flex gap-3 rounded-2xl bg-sage p-5 text-sm leading-relaxed text-ink">
                    <AlertTriangle size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-brand-deep" aria-hidden />{t('patchTest')}
                  </p>
                )}
              </section>
            ))}
            <section id="faq" aria-labelledby="faq-h" className="scroll-mt-28">
              <h2 id="faq-h" className="text-h3 font-semibold text-ink">{t('faqTitle')}</h2>
              <div className="mt-6"><Faq items={t.raw('faq') as { q: string; a: string }[]} /></div>
            </section>
          </div>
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
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@type': 'Product',
        '@id': `${url}#product`,
        name: t('name'),
        description: t('meta.description'),
        sku: product.sku,
        url,
        image: product.gallery.map((g) => `${SITE_URL}${images[g].src}`),
        category: t('schemaCategory'),
        brand: { '@type': 'Brand', name: 'Sidr Powder' },
        manufacturer: { '@id': ORG_ID },
        countryOfOrigin: { '@type': 'Country', name: 'Morocco' },
        material: product.botanicalName,
        additionalProperty: [
          { '@type': 'PropertyValue', name: 'Botanical name', value: product.botanicalName },
          { '@type': 'PropertyValue', name: 'Plant family', value: product.family },
          { '@type': 'PropertyValue', name: 'Plant part', value: product.plantPart },
          { '@type': 'PropertyValue', name: 'Private-label MOQ', value: '50 pieces' },
        ],
        // No `offers`, `aggregateRating` or `review`: no public price or genuine reviews exist.
      }} />
    </>
  );
}
