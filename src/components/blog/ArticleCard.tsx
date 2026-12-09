import { Link } from '@/i18n/navigation';
import { Img } from '@/components/ui/Img';
import type { ImageKey } from '@/content/images';
import clsx from 'clsx';

export interface CardArticle { slug: string; title: string; excerpt: string; image: ImageKey; categoryLabel: string; readingLabel: string; dateLabel: string }

export function ArticleCard({ a, className, headingLevel = 3 }: { a: CardArticle; className?: string; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? 'h2' : 'h3';
  return (
    <article className={clsx('group flex flex-col', className)}>
      <Link href={{ pathname: '/blog/[slug]', params: { slug: a.slug } }} className="block overflow-hidden rounded-[var(--radius-card)] bg-sage" tabIndex={-1} aria-hidden>
        <Img slot={a.image} alt={a.title} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="aspect-square transition-transform duration-700 group-hover:scale-[1.03]" />
      </Link>
      <div className="mt-5 flex items-center gap-3 text-[0.8125rem] text-muted">
        <span className="font-semibold text-brand">{a.categoryLabel}</span><span aria-hidden>·</span><span>{a.readingLabel}</span>
      </div>
      <H className="mt-2.5 text-xl font-semibold leading-snug text-ink">
        <Link href={{ pathname: '/blog/[slug]', params: { slug: a.slug } }} className="decoration-line-strong underline-offset-4 group-hover:underline">{a.title}</Link>
      </H>
      <p className="mt-2.5 line-clamp-3 leading-relaxed text-muted">{a.excerpt}</p>
      <p className="mt-4 text-[0.8125rem] text-muted"><time>{a.dateLabel}</time></p>
    </article>
  );
}
