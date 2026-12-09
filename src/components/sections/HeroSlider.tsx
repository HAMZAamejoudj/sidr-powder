'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { ArrowUpRight } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { Img } from '@/components/ui/Img';
import { RichHeadline } from '@/components/ui/RichHeadline';
import type { ImageKey } from '@/content/images';
import clsx from 'clsx';

type Slide = { eyebrow: string; title: string; text: string; primary: string; secondary: string; alt: string };
const SLIDES: { img: ImageKey; primaryHref: '/products' | '/private-label'; secondaryHref: '/contact' }[] = [
  { img: 'hero1', primaryHref: '/products', secondaryHref: '/contact' },
  { img: 'hero2', primaryHref: '/products', secondaryHref: '/contact' },
  { img: 'hero3', primaryHref: '/private-label', secondaryHref: '/contact' },
];
const DURATION = 5000;

export function HeroSlider() {
  const t = useTranslations('slider');
  const slides = t.raw('slides') as Slide[];
  const [index, setIndex] = useState(0);
  const touchX = useRef<number | null>(null);
  const count = SLIDES.length;

  const go = useCallback((i: number) => setIndex(((i % count) + count) % count), [count]);
  const active = true;

  useEffect(() => {
    const id = window.setTimeout(() => go(index + 1), DURATION);
    return () => window.clearTimeout(id);
  }, [index, go]);

  return (
    <section aria-roledescription="carousel" aria-label={t('label')}
      className="relative isolate mt-20 h-[min(85svh,740px)] min-h-[580px] overflow-hidden bg-[#F9FAF7]"
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        const rtl = document.documentElement.dir === 'rtl';
        if (Math.abs(dx) > 50) go(index + ((dx < 0) !== rtl ? 1 : -1));
        touchX.current = null;
      }}>
      {SLIDES.map((s, i) => {
        const c = slides[i];
        const on = i === index;
        const Heading = i === 0 ? 'h1' : 'h2';
        return (
          <div key={i} role="group" aria-roledescription="slide" aria-label={`${i + 1} / ${count}`} aria-hidden={!on}
            inert={!on || undefined}
            className={clsx('absolute inset-0 transition-opacity duration-[1100ms] ease-[var(--ease-soft)]', on ? 'z-10 opacity-100' : 'z-0 opacity-0')}>
            <div className="container-x relative grid h-full items-center gap-8 pb-24 pt-8 lg:grid-cols-12">
              <div className={clsx('lg:col-span-7 transition-all duration-700 delay-150', on ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0')}>
                <p className="eyebrow mb-4">{c.eyebrow}</p>
                <Heading className="headline text-display text-ink"><RichHeadline text={c.title} /></Heading>
                <p className="mt-5 max-w-xl text-lead text-muted">{c.text}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href={s.primaryHref} className="btn btn-primary" tabIndex={on ? 0 : -1}>{c.primary} <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden className="rtl:-scale-x-100" /></Link>
                  <Link href={s.secondaryHref} className="btn btn-secondary" tabIndex={on ? 0 : -1}>{c.secondary}</Link>
                </div>
              </div>
              <div className={clsx('hidden sm:flex justify-center lg:col-span-5 lg:justify-end transition-all duration-700 delay-200', on ? 'scale-100 opacity-100' : 'scale-95 opacity-0')}>
                <div className="relative aspect-square w-80 overflow-hidden rounded-full border-4 border-white bg-white shadow-xl md:w-[440px] lg:w-[540px]">
                  <Img slot={s.img} alt={c.alt} fill priority={i === 0} sizes="(min-width: 1024px) 540px, 440px" className="!absolute inset-0 h-full w-full" imgClassName="object-contain" />
                </div>
              </div>
            </div>
          </div>
        );
      })}

      <div className="absolute inset-x-0 bottom-6 z-20">
        <div className="container-x flex flex-col items-center justify-center gap-3">
          <div className="flex items-center justify-center gap-2" role="group" aria-label={t('choose')}>
            {SLIDES.map((_, i) => (
              <button key={i} type="button" onClick={() => go(i)} aria-label={t('goTo', { n: i + 1 })} aria-current={i === index ? 'true' : undefined}
                className="group relative h-8 w-12 sm:w-16">
                <span className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 overflow-hidden rounded-full bg-ink/15">
                  <span key={`${index}-${i}`} className={clsx('block h-full origin-left rounded-full bg-brand-deep rtl:origin-right',
                    i === index ? 'animate-[progress_5s_linear_forwards]' : 'scale-x-0')} />
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
      <p className="sr-only" aria-live={active ? 'off' : 'polite'}>{t('status', { n: index + 1, total: count })}</p>
    </section>
  );
}
