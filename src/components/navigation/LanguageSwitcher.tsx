'use client';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { useParams } from 'next/navigation';
import { Check, ChevronDown, Globe } from 'lucide-react';
import { usePathname, getPathname } from '@/i18n/navigation';
import { routing, type Locale } from '@/i18n/routing';
import clsx from 'clsx';

const subscribeNoop = () => () => {};
function readAlternates() {
  const map: Record<string, string> = {};
  document.querySelectorAll<HTMLLinkElement>('link[rel="alternate"][hreflang]').forEach((l) => {
    const h = l.getAttribute('hreflang') || '';
    if ((routing.locales as readonly string[]).includes(h)) map[h] = new URL(l.href).pathname;
  });
  return JSON.stringify(map);
}

const names: Record<Locale, string> = { en: 'English', fr: 'Français', ar: 'العربية', es: 'Español' };

/** Links to the equivalent page in each language. Uses the page's hreflang links when present (articles have localized slugs). */
export function LanguageSwitcher({ variant = 'dropdown' }: { variant?: 'dropdown' | 'list' }) {
  const locale = useLocale() as Locale;
  const t = useTranslations('nav');
  const pathname = usePathname();
  const params = useParams();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  // Read the page's hreflang alternates (articles have per-language slugs). Server snapshot is empty.
  const altRaw = useSyncExternalStore(subscribeNoop, readAlternates, () => '');
  const alt: Partial<Record<Locale, string>> = altRaw ? JSON.parse(altRaw) : {};

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('mousedown', onDoc); document.removeEventListener('keydown', onKey); };
  }, [open]);

  const hrefFor = (l: Locale) => {
    if (alt[l]) return alt[l]!;
    try {
      return getPathname({ locale: l, href: { pathname, params } as Parameters<typeof getPathname>[0]['href'] });
    } catch {
      return l === routing.defaultLocale ? '/' : `/${l}`;
    }
  };

  const items = routing.locales.map((l) => (
    <li key={l}>
      <a href={hrefFor(l)} hrefLang={l} lang={l} aria-current={l === locale ? 'true' : undefined}
        className={clsx('flex items-center justify-between gap-6 rounded-xl px-3.5 py-2.5 text-[0.9375rem] transition-colors',
          l === locale ? 'font-semibold text-brand-deep' : 'text-ink hover:bg-sage')}>
        <span>{names[l]}</span>
        {l === locale ? <Check size={16} strokeWidth={1.75} aria-hidden /> : <span className="text-xs uppercase text-muted">{l}</span>}
      </a>
    </li>
  ));

  if (variant === 'list') return <ul className="grid grid-cols-2 gap-1" aria-label={t('language')}>{items}</ul>;

  return (
    <div className="relative" ref={ref}>
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-haspopup="true"
        className="glass inline-flex h-10 items-center gap-1.5 rounded-full px-3.5 text-sm font-semibold text-ink">
        <Globe size={16} strokeWidth={1.75} aria-hidden />
        <span className="sr-only">{t('language')}: </span><span className="uppercase">{locale}</span>
        <ChevronDown size={14} strokeWidth={1.75} aria-hidden className={clsx('transition-transform', open && 'rotate-180')} />
      </button>
      {open && (
        <div className="glass absolute end-0 top-12 z-50 w-52 rounded-2xl p-1.5">
          <ul>{items}</ul>
        </div>
      )}
    </div>
  );
}
