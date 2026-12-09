import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ArrowUpRight, Boxes, Tag, Truck, FileText } from 'lucide-react';
import { LotusHandIcon } from '@/components/ui/LotusHandIcon';
import { LotusHandsIcon } from '@/components/ui/LotusHandsIcon';
import { Link } from '@/i18n/navigation';
import { HeroSlider } from '@/components/sections/HeroSlider';
import { CtaBand } from '@/components/sections/CtaBand';
import { Img } from '@/components/ui/Img';
import { Faq } from '@/components/ui/Faq';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { RichHeadline } from '@/components/ui/RichHeadline';
import { ArticleCard } from '@/components/blog/ArticleCard';
import { buildMetadata, localizedUrl } from '@/lib/seo/metadata';
import { JsonLd, webPageLd } from '@/lib/seo/jsonld';
import { getArticles } from '@/lib/content';
import { toCard } from '@/lib/i18n/format';
import { product } from '@/content/products';
import type { Locale } from '@/i18n/routing';

type P = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'home.meta' });
  return buildMetadata({ locale, href: '/', title: t('title'), description: t('description') });
}

const trustIcons = [LotusHandIcon, LotusHandsIcon, Boxes, Tag, Truck, FileText];

export default async function Home({ params }: P) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('home');
  const img = await getTranslations('images');
  const blog = await getTranslations('blogList');
  const articles = getArticles(locale).slice(0, 3);
  const trust = t.raw('trust.items') as { title: string; text: string }[];
  const apps = t.raw('applications.items') as { title: string; text: string }[];
  const steps = t.raw('sourcing.steps') as { title: string; text: string }[];
  const industries = t.raw('industries.items') as string[];
  const faq = t.raw('faq.items') as { q: string; a: string }[];
  const idRows = t.raw('what.facts') as { k: string; v: string }[];

  return (
    <>
      <HeroSlider />

      {/* Trust strip */}
      <section aria-label={t('trust.label')} className="border-b border-line bg-surface">
        <div className="container-x grid grid-cols-2 gap-x-6 gap-y-8 py-12 md:grid-cols-3 lg:grid-cols-6">
          {trust.map((it, i) => {
            const Icon = trustIcons[i];
            return (
              <div key={i}>
                <Icon size={36} strokeWidth={1.5} className="text-brand" aria-hidden />
                <p className="mt-3 text-[0.9375rem] font-semibold text-ink">{it.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{it.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Products */}
      <section className="container-x section" aria-labelledby="products-h">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-6">
            <Link href={{ pathname: '/products/[slug]', params: { slug: product.slug } }} className="group block overflow-hidden rounded-[2rem] bg-sage" tabIndex={-1} aria-hidden>
              <Img slot="product" alt={img('product')} sizes="(min-width:1024px) 50vw, 100vw" className="aspect-square transition-transform duration-700 group-hover:scale-[1.02]" />
            </Link>
          </div>
          <div className="lg:col-span-6">
            <p className="eyebrow">{t('products.eyebrow')}</p>
            <h2 id="products-h" className="headline mt-4 text-h2"><RichHeadline text={t('products.title')} /></h2>
            <p className="mt-5 text-lead text-muted">{t('products.text')}</p>
            <dl className="mt-9 divide-y divide-line border-y border-line">
              {(['bulk', 'retail', 'privateLabel'] as const).map((f) => (
                <div key={f} className="grid grid-cols-[1fr_auto] gap-4 py-4">
                  <dt className="font-semibold text-ink">{t(`products.formats.${f}.name`)}</dt>
                  <dd className="text-end text-muted">{t(`products.formats.${f}.moq`)}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href={{ pathname: '/products/[slug]', params: { slug: product.slug } }} className="btn btn-primary">{t('products.cta')} <ArrowUpRight size={16} aria-hidden className="rtl:-scale-x-100" /></Link>
              <Link href="/products" className="btn btn-secondary">{t('products.all')}</Link>
            </div>
          </div>
        </div>
      </section>

      {/* What is Sidr */}
      <section className="section rule" aria-labelledby="what-h">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-20">
          <div className="lg:order-2 lg:col-span-5">
            <Img slot="leaves" alt={img('leaves')} sizes="(min-width:1024px) 40vw, 100vw" className="aspect-[4/5] rounded-[2rem]" />
          </div>
          <div className="lg:order-1 lg:col-span-7 lg:pt-6">
            <SectionHeading eyebrow={t('what.eyebrow')} title={t('what.title')} />
            <div className="mt-6 space-y-5 text-lead text-muted">
              {(t.raw('what.paragraphs') as string[]).map((p, i) => <p key={i}>{p}</p>)}
            </div>
            <table className="mt-10 w-full text-start text-[0.9375rem]">
              <caption className="sr-only">{t('what.tableCaption')}</caption>
              <tbody className="divide-y divide-line border-y border-line">
                {idRows.map((r) => (
                  <tr key={r.k}><th scope="row" className="w-2/5 py-3.5 text-start font-semibold text-ink">{r.k}</th><td className="py-3.5 text-muted">{r.v}</td></tr>
                ))}
              </tbody>
            </table>
            <Link href="/benefits" className="link-arrow mt-8">{t('what.cta')} <ArrowUpRight size={16} aria-hidden className="rtl:-scale-x-100" /></Link>
          </div>
        </div>
      </section>

      {/* Hair & scalp applications */}
      <section className="section bg-surface" aria-labelledby="apps-h">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
              <p className="eyebrow">{t('applications.eyebrow')}</p>
              <h2 id="apps-h" className="headline mt-4 text-h2"><RichHeadline text={t('applications.title')} /></h2>
              <p className="mt-5 text-lead text-muted">{t('applications.text')}</p>
              <p className="mt-6 rounded-2xl bg-sage p-5 text-sm leading-relaxed text-muted">{t('applications.note')}</p>
            </div>
            <ol className="lg:col-span-6 lg:col-start-7">
              {apps.map((a, i) => (
                <li key={i} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-line py-8 first:border-t-0 first:pt-0">
                  <span className="text-sm font-semibold tabular-nums text-brand">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3 className="text-h3 font-semibold text-ink">{a.title}</h3>
                    <p className="mt-2.5 leading-relaxed text-muted">{a.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Sourcing */}
      <section className="container-x section" aria-labelledby="src-h">
        <SectionHeading eyebrow={t('sourcing.eyebrow')} title={t('sourcing.title')} intro={t('sourcing.text')} />
        <ol className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={i} className="border-t border-ink/80 pt-5">
              <span className="text-sm font-semibold text-brand">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-2 text-lg font-semibold text-ink">{s.title}</h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-12 max-w-3xl text-sm text-muted">{t('sourcing.disclaimer')}</p>
      </section>

      {/* Wholesale & private label */}
      <section className="container-x pb-[clamp(4.5rem,3rem+6vw,8.5rem)]" aria-label={t('commercial.label')}>
        <div className="grid gap-6 lg:grid-cols-2">
          {(['wholesale', 'privateLabel'] as const).map((k) => (
            <article key={k} className="group flex flex-col overflow-hidden rounded-[2rem] border border-line bg-surface">
              <Img slot={k === 'wholesale' ? 'bulk' : 'privateLabel'} alt={img(k === 'wholesale' ? 'bulk' : 'privateLabel')} sizes="(min-width:1024px) 50vw, 100vw" className="aspect-[16/10]" />
              <div className="flex flex-1 flex-col p-8 sm:p-10">
                <p className="eyebrow">{t(`commercial.${k}.eyebrow`)}</p>
                <h2 className="headline mt-3 text-[clamp(1.6rem,1.3rem+1vw,2.25rem)] leading-tight"><RichHeadline text={t(`commercial.${k}.title`)} /></h2>
                <p className="mt-4 leading-relaxed text-muted">{t(`commercial.${k}.text`)}</p>
                <ul className="mt-6 space-y-2 text-[0.9375rem] text-ink">
                  {(t.raw(`commercial.${k}.points`) as string[]).map((p) => <li key={p} className="flex gap-3"><span className="mt-2.5 h-1 w-3 shrink-0 bg-brand" aria-hidden />{p}</li>)}
                </ul>
                <div className="mt-auto pt-8">
                  <Link href={k === 'wholesale' ? '/products' : '/private-label'} className="btn btn-primary">{t(`commercial.${k}.cta`)} <ArrowUpRight size={16} aria-hidden className="rtl:-scale-x-100" /></Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Industries */}
      <section className="section rule bg-surface" aria-labelledby="ind-h">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">{t('industries.eyebrow')}</p>
            <h2 id="ind-h" className="headline mt-4 text-h2"><RichHeadline text={t('industries.title')} /></h2>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:col-span-8">
            {industries.map((name) => (
              <li key={name} className="flex items-center justify-between border-b border-line py-5 text-lg text-ink sm:odd:me-8">
                {name}<span className="h-1.5 w-1.5 rounded-full bg-brand/60" aria-hidden />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Blog */}
      {articles.length > 0 && (
        <section className="container-x section" aria-labelledby="blog-h">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow={t('blog.eyebrow')} title={t('blog.title')} />
            <Link href="/blog" className="link-arrow">{t('blog.cta')} <ArrowUpRight size={16} aria-hidden className="rtl:-scale-x-100" /></Link>
          </div>
          <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((a) => (
              <ArticleCard key={a.id} a={toCard(a, locale, (c) => blog(`categories.${c}`), (m) => blog('readingTime', { m }))} />
            ))}
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="section rule" aria-labelledby="faq-h">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">{t('faq.eyebrow')}</p>
            <h2 id="faq-h" className="headline mt-4 text-h2"><RichHeadline text={t('faq.title')} /></h2>
          </div>
          <div className="lg:col-span-8"><Faq items={faq} /></div>
        </div>
      </section>

      {/* Video showcase */}
      <section className="container-x section" aria-labelledby="video-h">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="eyebrow">SIDR POWDER</p>
            <h2 id="video-h" className="headline mt-4 text-h2 text-ink">Pure Moroccan Sidr Leaf Powder</h2>
            <p className="mt-5 text-lead text-muted">
              Finely milled from wild Ziziphus lotus leaves, preserving natural saponins and rich botanical colour for hair care, cosmetic formulations and private-label brands.
            </p>
          </div>
          <div className="lg:col-span-7 flex justify-center lg:justify-end">
            <div className="relative aspect-square w-full max-w-[460px] overflow-hidden rounded-[2rem] bg-sage shadow-lg">
              <video
                src="/vedio/sider%20powder.mp4"
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                className="h-full w-full scale-[1.45] object-cover object-[52%_38%]"
              />
            </div>
          </div>
        </div>
      </section>

      <CtaBand title={t('finalCta')} />
      <JsonLd data={webPageLd({ url: localizedUrl(locale, '/'), name: t('meta.title'), description: t('meta.description'), locale })} />
    </>
  );
}
