import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ArrowUpRight } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { Img } from '@/components/ui/Img';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { RichHeadline } from '@/components/ui/RichHeadline';
import { BlogExplorer } from '@/components/blog/BlogExplorer';
import { buildMetadata, localizedUrl } from '@/lib/seo/metadata';
import { JsonLd, webPageLd } from '@/lib/seo/jsonld';
import { getArticles, type ArticleCategory } from '@/lib/content';
import { toCard, formatDate } from '@/lib/i18n/format';
import type { Locale } from '@/i18n/routing';

type P = { params: Promise<{ locale: Locale }> };
const CATS: ArticleCategory[] = ['botany', 'usage', 'sourcing', 'formulation'];

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'blogList.meta' });
  return buildMetadata({ locale, href: '/blog', title: t('title'), description: t('description') });
}

export default async function BlogPage({ params }: P) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('blogList');
  const nav = await getTranslations('nav');
  const all = getArticles(locale);
  const featured = all.find((a) => a.featured) || all[0];
  const rest = all.filter((a) => a !== featured);
  const card = (a: (typeof all)[number]) => ({ ...toCard(a, locale, (c) => t(`categories.${c}`), (m) => t('readingTime', { m })), category: a.category });
  const url = localizedUrl(locale, '/blog');

  return (
    <>
      <section className="container-x pt-32 md:pt-40">
        <Breadcrumbs label={nav('breadcrumb')} items={[{ name: nav('home'), href: '/', url: localizedUrl(locale, '/') }, { name: nav('blog'), url }]} />
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <h1 className="headline text-h1 lg:col-span-7"><RichHeadline text={t('title')} /></h1>
          <p className="text-lead text-muted lg:col-span-5 lg:pt-3">{t('intro')}</p>
        </div>
      </section>

      {featured && (
        <section className="container-x section-tight" aria-label={t('featured')}>
          <article className="group grid items-center gap-10 lg:grid-cols-12">
            <Link href={{ pathname: '/blog/[slug]', params: { slug: featured.slug } }} tabIndex={-1} aria-hidden className="block overflow-hidden rounded-[2rem] lg:col-span-7">
              <Img slot={featured.image} alt={featured.title} priority sizes="(min-width:1024px) 58vw, 100vw" className="aspect-[16/9] transition-transform duration-700 group-hover:scale-[1.02]" />
            </Link>
            <div className="lg:col-span-5">
              <p className="eyebrow">{t('featured')} · {t(`categories.${featured.category}`)}</p>
              <h2 className="mt-4 text-[clamp(1.75rem,1.4rem+1.2vw,2.5rem)] font-semibold leading-tight text-ink">
                <Link href={{ pathname: '/blog/[slug]', params: { slug: featured.slug } }} className="decoration-line-strong underline-offset-4 hover:underline">{featured.title}</Link>
              </h2>
              <p className="mt-4 leading-relaxed text-muted">{featured.excerpt}</p>
              <p className="mt-5 text-sm text-muted">{formatDate(featured.published, locale)} · {t('readingTime', { m: featured.readingMinutes })}</p>
              <Link href={{ pathname: '/blog/[slug]', params: { slug: featured.slug } }} className="link-arrow mt-6">{t('read')} <ArrowUpRight size={16} aria-hidden className="rtl:-scale-x-100" /></Link>
            </div>
          </article>
        </section>
      )}

      <section className="container-x section-tight pt-4">
        <BlogExplorer items={rest.map(card)} categories={CATS.map((c) => ({ id: c, label: t(`categories.${c}`) }))} />
      </section>

      <JsonLd data={{ ...webPageLd({ url, name: t('meta.title'), description: t('meta.description'), locale, type: 'CollectionPage' }),
        mainEntity: { '@type': 'ItemList', itemListElement: all.map((a, i) => ({ '@type': 'ListItem', position: i + 1, url: localizedUrl(locale, { pathname: '/blog/[slug]', params: { slug: a.slug } }), name: a.title })) } }} />
    </>
  );
}
