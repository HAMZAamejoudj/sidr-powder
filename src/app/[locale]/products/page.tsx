import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ArrowUpRight, Check } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { Img } from '@/components/ui/Img';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { RichHeadline } from '@/components/ui/RichHeadline';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Faq } from '@/components/ui/Faq';
import { CtaBand } from '@/components/sections/CtaBand';
import { buildMetadata, localizedUrl } from '@/lib/seo/metadata';
import { JsonLd, webPageLd } from '@/lib/seo/jsonld';
import { product } from '@/content/products';
import type { Locale } from '@/i18n/routing';

type P = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'productsPage.meta' });
  return buildMetadata({ locale, href: '/products', title: t('title'), description: t('description') });
}

export default async function ProductsPage({ params }: P) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('productsPage');
  const nav = await getTranslations('nav');
  const pt = await getTranslations('product');
  const img = await getTranslations('images');
  const rows = t.raw('compare.rows') as { label: string; bulk: string; retail: string; privateLabel: string }[];
  const href = { pathname: '/products/[slug]' as const, params: { slug: product.slug } };

  return (
    <>
      <section className="container-x pt-32 md:pt-40">
        <Breadcrumbs label={nav('breadcrumb')} items={[{ name: nav('home'), href: '/', url: localizedUrl(locale, '/') }, { name: nav('products'), url: localizedUrl(locale, '/products') }]} />
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <h1 className="headline text-h1 lg:col-span-7"><RichHeadline text={t('title')} /></h1>
          <p className="text-lead text-muted lg:col-span-5 lg:pt-3">{t('intro')}</p>
        </div>
      </section>

      {/* Single-product showcase (the company sells one genuine product in several supply formats) */}
      <section className="container-x section-tight" aria-labelledby="prod-h">
        <article className="grid overflow-hidden rounded-[2rem] border border-line bg-surface lg:grid-cols-2">
          <Link href={href} tabIndex={-1} aria-hidden className="group block overflow-hidden bg-sage">
            <Img slot="product" alt={img('product')} priority sizes="(min-width:1024px) 50vw, 100vw" className="aspect-square h-full transition-transform duration-700 group-hover:scale-[1.02]" />
          </Link>
          <div className="flex flex-col p-8 sm:p-12 lg:p-14">
            <p className="eyebrow">{pt('eyebrow')}</p>
            <h2 id="prod-h" className="mt-4 text-h2 font-semibold leading-tight text-ink"><Link href={href} className="hover:text-brand-deep">{pt('name')}</Link></h2>
            <p className="mt-2 italic text-muted">{product.botanicalName}</p>
            <p className="mt-6 leading-relaxed text-muted">{pt('short')}</p>
            <ul className="mt-7 space-y-3">
              {(t.raw('highlights') as string[]).map((h) => (
                <li key={h} className="flex gap-3 text-[0.9375rem] text-ink"><Check size={18} strokeWidth={1.75} className="mt-0.5 shrink-0 text-brand" aria-hidden />{h}</li>
              ))}
            </ul>
            <div className="mt-auto flex flex-wrap gap-3 pt-10">
              <Link href={href} className="btn btn-primary">{t('viewProduct')} <ArrowUpRight size={16} aria-hidden className="rtl:-scale-x-100" /></Link>
              <Link href="/contact" className="btn btn-secondary">{t('requestSpecs')}</Link>
            </div>
          </div>
        </article>
      </section>

      {/* Supply formats comparison */}
      <section className="container-x section-tight" aria-labelledby="fmt-h">
        <SectionHeading eyebrow={t('compare.eyebrow')} title={t('compare.title')} intro={t('compare.intro')} />
        <div className="mt-10 overflow-x-auto rounded-3xl border border-line bg-surface">
          <table className="w-full min-w-[720px] text-[0.9375rem]">
            <caption className="sr-only">{t('compare.title')}</caption>
            <thead>
              <tr className="border-b border-line bg-sage/60 text-start">
                <th scope="col" className="p-5 text-start font-semibold text-muted"><span className="sr-only">{t('compare.feature')}</span></th>
                {(['bulk', 'retail', 'privateLabel'] as const).map((f) => <th key={f} scope="col" className="p-5 text-start text-base font-semibold text-ink">{pt(`formats.${f}.name`)}</th>)}
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {rows.map((r) => (
                <tr key={r.label}>
                  <th scope="row" className="p-5 text-start font-semibold text-ink">{r.label}</th>
                  <td className="p-5 text-muted">{r.bulk}</td><td className="p-5 text-muted">{r.retail}</td><td className="p-5 text-muted">{r.privateLabel}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-5 text-sm text-muted">{t('compare.note')}</p>
      </section>

      <section className="section rule" aria-labelledby="pfaq-h">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <h2 id="pfaq-h" className="headline text-h2 lg:col-span-4"><RichHeadline text={t('faqTitle')} /></h2>
          <div className="lg:col-span-8"><Faq items={t.raw('faq') as { q: string; a: string }[]} /></div>
        </div>
      </section>

      <CtaBand />
      <JsonLd data={[
        webPageLd({ url: localizedUrl(locale, '/products'), name: t('meta.title'), description: t('meta.description'), locale, type: 'CollectionPage' }),
        { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: [{ '@type': 'ListItem', position: 1, url: localizedUrl(locale, href), name: pt('name') }] },
      ]} />
    </>
  );
}
