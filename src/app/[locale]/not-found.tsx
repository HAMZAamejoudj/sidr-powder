import { getTranslations } from 'next-intl/server';
import { ArrowUpRight } from 'lucide-react';
import { Link } from '@/i18n/navigation';

export default async function NotFound() {
  const t = await getTranslations('notFound');
  return (
    <section className="container-x flex min-h-[78vh] flex-col items-start justify-center pt-28">
      <p className="eyebrow">404</p>
      <h1 className="headline mt-4 max-w-3xl text-h1 text-ink">{t('title')}</h1>
      <p className="mt-5 max-w-xl text-lead text-muted">{t('text')}</p>
      <div className="mt-9 flex flex-wrap gap-3">
        <Link href="/" className="btn btn-primary">{t('home')}</Link>
        <Link href="/products" className="btn btn-secondary">{t('products')}</Link>
        <Link href="/blog" className="link-arrow ms-2 self-center">{t('blog')} <ArrowUpRight size={16} aria-hidden className="rtl:-scale-x-100" /></Link>
      </div>
    </section>
  );
}
