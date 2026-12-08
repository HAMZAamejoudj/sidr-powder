import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ArrowUpRight } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { Img } from '@/components/ui/Img';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Toc } from '@/components/blog/Toc';
import { ArticleCard } from '@/components/blog/ArticleCard';
import { CtaBand } from '@/components/sections/CtaBand';
import { buildMetadata, localizedUrl } from '@/lib/seo/metadata';
import { JsonLd, ORG_ID, WEBSITE_ID } from '@/lib/seo/jsonld';
import { getArticles, getArticle, getArticleById, articleSlugs } from '@/lib/content';
import { toCard, formatDate } from '@/lib/i18n/format';
import { images } from '@/content/images';
import { product } from '@/content/products';
import { SITE_URL } from '@/content/site';
import { routing, type Locale } from '@/i18n/routing';

type P = { params: Promise<{ locale: Locale; slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => getArticles(locale).map((a) => ({ locale, slug: a.slug })));
}

function hrefs(id: string) {
  const s = articleSlugs(id);
  return Object.fromEntries(routing.locales.map((l) => [l, { pathname: '/blog/[slug]' as const, params: { slug: s[l] } }])) as Record<Locale, { pathname: '/blog/[slug]'; params: { slug: string } }>;
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { locale, slug } = await params;
  const a = getArticle(locale, slug);
  if (!a) return {};
  return buildMetadata({ locale, href: hrefs(a.id), title: a.title, description: a.description, image: images[a.image].src, type: 'article', publishedTime: a.published, modifiedTime: a.updated });
}

export default async function ArticlePage({ params }: P) {
  const { locale, slug } = await params;
  const a = getArticle(locale, slug);
  if (!a) notFound();
  setRequestLocale(locale);
  const t = await getTranslations('article');
  const nav = await getTranslations('nav');
  const blog = await getTranslations('blogList');
  const url = localizedUrl(locale, { pathname: '/blog/[slug]', params: { slug } });
  const related = a.related.map((id) => getArticleById(locale, id)).filter(Boolean).slice(0, 3);
  const showToc = a.headings.filter((h) => h.level === 2).length >= 3;

  return (
    <>
      <article>
        <header className="container-x pt-32 md:pt-40">
          <Breadcrumbs label={nav('breadcrumb')} items={[
            { name: nav('home'), href: '/', url: localizedUrl(locale, '/') },
            { name: nav('blog'), href: '/blog', url: localizedUrl(locale, '/blog') },
            { name: a.title, url },
          ]} />
          <div className="mx-auto mt-10 max-w-3xl text-center">
            <p className="eyebrow">{blog(`categories.${a.category}`)}</p>
            <h1 className="mt-4 text-[clamp(2rem,1.5rem+2vw,3.25rem)] font-semibold leading-[1.1] tracking-tight text-ink">{a.title}</h1>
            <p className="mt-5 text-lead text-muted">{a.excerpt}</p>
            <p className="mt-6 text-sm text-muted">
              {t('by')} <span className="font-semibold text-ink">{t('author')}</span> · <time dateTime={a.published}>{formatDate(a.published, locale)}</time>
              {a.updated !== a.published && <> · {t('updated')} <time dateTime={a.updated}>{formatDate(a.updated, locale)}</time></>} · {blog('readingTime', { m: a.readingMinutes })}
            </p>
          </div>
          <Img slot={a.image} alt={t('coverAlt', { title: a.title })} priority sizes="(min-width:1360px) 1280px, 100vw" className="mt-12 aspect-[16/9] rounded-[2rem] md:aspect-[21/9]" />
        </header>

        <div className="container-x section-tight">
          <div className="grid gap-12 lg:grid-cols-12">
            {showToc && <aside className="hidden lg:col-span-3 lg:block lg:sticky lg:top-28 lg:self-start"><Toc headings={a.headings} title={t('toc')} /></aside>}
            <div className={showToc ? 'min-w-0 lg:col-span-7 lg:col-start-5' : 'mx-auto min-w-0 max-w-3xl lg:col-span-12'}>
              {showToc && <details className="mb-10 rounded-2xl border border-line bg-surface p-5 lg:hidden"><summary className="cursor-pointer font-semibold">{t('toc')}</summary><div className="mt-4"><Toc headings={a.headings} title={t('toc')} /></div></details>}
              <div className="prose-sidr" dangerouslySetInnerHTML={{ __html: a.html }} />
              <aside className="mt-14 rounded-3xl border border-line bg-surface p-7 sm:p-9" aria-label={t('productBox')}>
                <p className="eyebrow">{t('productBox')}</p>
                <p className="mt-3 text-xl font-semibold text-ink">{t('productTitle')}</p>
                <p className="mt-2 leading-relaxed text-muted">{t('productText')}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link href={{ pathname: '/products/[slug]', params: { slug: product.slug } }} className="btn btn-primary btn-sm">{t('productCta')} <ArrowUpRight size={14} aria-hidden className="rtl:-scale-x-100" /></Link>
                  <Link href="/contact" className="btn btn-secondary btn-sm">{t('quoteCta')}</Link>
                </div>
              </aside>
              <p className="mt-10 border-t border-line pt-6 text-sm leading-relaxed text-muted">{t('disclaimer')}</p>
            </div>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="container-x section-tight rule" aria-labelledby="rel-h">
          <h2 id="rel-h" className="headline text-h2">{t('related')}</h2>
          <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => <ArticleCard key={r!.id} a={toCard(r!, locale, (c) => blog(`categories.${c}`), (m) => blog('readingTime', { m }))} />)}
          </div>
        </section>
      )}
      <CtaBand />
      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'BlogPosting', '@id': `${url}#article`, mainEntityOfPage: url, headline: a.title, description: a.description,
        image: `${SITE_URL}${images[a.image].src}`, datePublished: a.published, dateModified: a.updated, inLanguage: locale,
        author: { '@type': 'Organization', name: t('author'), url: `${SITE_URL}/` }, publisher: { '@id': ORG_ID }, isPartOf: { '@id': WEBSITE_ID },
      }} />
    </>
  );
}
