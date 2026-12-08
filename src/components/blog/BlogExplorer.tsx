'use client';
import { useMemo, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Search } from 'lucide-react';
import { ArticleCard, type CardArticle } from './ArticleCard';
import clsx from 'clsx';

type Item = CardArticle & { category: string };

export function BlogExplorer({ items, categories }: { items: Item[]; categories: { id: string; label: string }[] }) {
  const t = useTranslations('blogList');
  const [cat, setCat] = useState('all');
  const [q, setQ] = useState('');
  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return items.filter((a) => (cat === 'all' || a.category === cat) && (!needle || `${a.title} ${a.excerpt}`.toLowerCase().includes(needle)));
  }, [items, cat, q]);

  return (
    <div>
      <div className="flex flex-col gap-5 border-b border-line pb-6 md:flex-row md:items-center md:justify-between">
        <div role="group" aria-label={t('filterLabel')} className="flex flex-wrap gap-2">
          {[{ id: 'all', label: t('all') }, ...categories].map((c) => (
            <button key={c.id} type="button" onClick={() => setCat(c.id)} aria-pressed={cat === c.id}
              className={clsx('rounded-full border px-4 py-2 text-sm font-medium transition-colors',
                cat === c.id ? 'border-brand-deep bg-brand-deep text-white' : 'border-line-strong bg-surface text-ink hover:border-brand')}>
              {c.label}
            </button>
          ))}
        </div>
        <label className="relative block md:w-72">
          <span className="sr-only">{t('search')}</span>
          <Search size={16} strokeWidth={1.75} className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-muted" aria-hidden />
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('search')} className="field ps-10" />
        </label>
      </div>
      <p className="sr-only" aria-live="polite">{t('count', { n: shown.length })}</p>
      {shown.length === 0 ? (
        <p className="py-16 text-center text-muted">{t('empty')}</p>
      ) : (
        <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((a) => <ArticleCard key={a.slug} a={a} headingLevel={2} />)}
        </div>
      )}
    </div>
  );
}
