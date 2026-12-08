import clsx from 'clsx';
import { RichHeadline } from './RichHeadline';

export function SectionHeading({ eyebrow, title, intro, align = 'start', as: As = 'h2', className }:
  { eyebrow?: string; title: string; intro?: string; align?: 'start' | 'center'; as?: 'h1' | 'h2'; className?: string }) {
  return (
    <div className={clsx('max-w-3xl', align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
      <As className={clsx('headline text-ink', As === 'h1' ? 'text-h1' : 'text-h2')}><RichHeadline text={title} /></As>
      {intro && <p className="mt-5 text-lead text-muted">{intro}</p>}
    </div>
  );
}
