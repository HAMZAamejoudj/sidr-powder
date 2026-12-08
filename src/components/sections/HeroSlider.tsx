'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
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
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [reduced, setReduced] = useState(false);
  const touchX = useRef<number | null>(null);
  const count = SLIDES.length;

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => { setReduced(mq.matches); if (mq.matches) setPlaying(false); };
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, []);

  const go = useCallback((i: number) => setIndex(((i % count) + count) % count), [count]);
  const active = playing && !hovered && !reduced;

  useEffect(() => {
    if (!active) return;
    const id = window.setTimeout(() => go(index + 1), DURATION);
    return () => window.clearTimeout(id);
  }, [active, index, go]);

  return (
    <section aria-roledescription="carousel" aria-label={t('label')}
      className="relative isolate h-[min(92svh,860px)] min-h-[600px] overflow-hidden bg-sage"
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setHovered(true)} onBlurCapture={() => setHovered(false)}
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
            <Img slot={s.img} alt={c.alt} fill priority={i === 0} sizes="100vw"
              className={clsx('!absolute inset-0 transition-transform duration-[6500ms] ease-out', on && !reduced ? 'scale-[1.04]' : 'scale-100')} />
            <div className="absolute inset-0 bg-gradient-to-r from-[#F9FAF7] via-[#F9FAF7]/85 to-[#F9FAF7]/10 rtl:bg-gradient-to-l md:via-[#F9FAF7]/70" />
            <div className="container-x relative flex h-full flex-col justify-center pb-24 pt-28">
              <div className={clsx('max-w-2xl transition-all duration-700 delay-150', on ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0')}>
                <p className="eyebrow mb-5">{c.eyebrow}</p>
                <Heading className="headline text-display text-ink"><RichHeadline text={c.title} /></Heading>
                <p className="mt-6 max-w-xl text-lead text-muted">{c.text}</p>
                <div className="mt-9 flex flex-wrap gap-3">
                  <Link href={s.primaryHref} className="btn btn-primary" tabIndex={on ? 0 : -1}>{c.primary} <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden className="rtl:-scale-x-100" /></Link>
                  <Link href={s.secondaryHref} className="btn btn-secondary" tabIndex={on ? 0 : -1}>{c.secondary}</Link>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      <div className="absolute inset-x-0 bottom-6 z-20">
        <div className="container-x flex items-center justify-between gap-4">
          <div className="flex items-center gap-2" role="group" aria-label={t('choose')}>
            {SLIDES.map((_, i) => (
              <button key={i} type="button" onClick={() => go(i)} aria-label={t('goTo', { n: i + 1 })} aria-current={i === index ? 'true' : undefined}
                className="group relative h-8 w-12 sm:w-16">
                <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 overflow-hidden rounded-full bg-ink/15">
                  <span key={`${index}-${active}`} className={clsx('block h-full origin-left rounded-full bg-brand-deep rtl:origin-right',
                    i < index && 'scale-x-100', i > index && 'scale-x-0', i === index && (active ? 'animate-[progress_5s_linear_forwards]' : 'scale-x-100'))} />
                </span>
              </button>
            ))}
          </div>
          <div className="glass flex items-center gap-1 rounded-full p-1">
            <button type="button" onClick={() => go(index - 1)} aria-label={t('prev')} className="inline-flex h-9 w-9 items-center justify-center rounded-full hover:bg-white">
              <ChevronLeft size={18} strokeWidth={1.75} className="rtl:-scale-x-100" />
            </button>
            <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing && !reduced ? t('pause') : t('play')} aria-pressed={!playing}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full hover:bg-white">
              {playing && !reduced ? <Pause size={16} strokeWidth={1.75} /> : <Play size={16} strokeWidth={1.75} />}
            </button>
            <button type="button" onClick={() => go(index + 1)} aria-label={t('next')} className="inline-flex h-9 w-9 items-center justify-center rounded-full hover:bg-white">
              <ChevronRight size={18} strokeWidth={1.75} className="rtl:-scale-x-100" />
            </button>
          </div>
        </div>
      </div>
      <p className="sr-only" aria-live={active ? 'off' : 'polite'}>{t('status', { n: index + 1, total: count })}</p>
    </section>
  );
}
