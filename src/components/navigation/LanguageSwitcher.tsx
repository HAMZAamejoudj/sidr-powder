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

function FlagIcon({ locale }: { locale: Locale }) {
  if (locale === 'en') {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" className="shrink-0 rounded-full border border-black/10" aria-hidden="true">
        <clipPath id="flag-en"><circle cx="12" cy="12" r="12" /></clipPath>
        <g clipPath="url(#flag-en)">
          <rect width="24" height="24" fill="#012169" />
          <path d="M0 0l24 24M24 0L0 24" stroke="#FFF" strokeWidth="4" />
          <path d="M0 0l24 24M24 0L0 24" stroke="#C8102E" strokeWidth="2" />
          <path d="M12 0v24M0 12h24" stroke="#FFF" strokeWidth="6" />
          <path d="M12 0v24M0 12h24" stroke="#C8102E" strokeWidth="3.5" />
        </g>
      </svg>
    );
  }
  if (locale === 'fr') {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" className="shrink-0 rounded-full border border-black/10" aria-hidden="true">
        <clipPath id="flag-fr"><circle cx="12" cy="12" r="12" /></clipPath>
        <g clipPath="url(#flag-fr)">
          <rect width="8" height="24" x="0" fill="#002395" />
          <rect width="8" height="24" x="8" fill="#FFFFFF" />
          <rect width="8" height="24" x="16" fill="#ED2939" />
        </g>
      </svg>
    );
  }
  if (locale === 'ar') {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" className="shrink-0 rounded-full border border-black/10" aria-hidden="true">
        <circle cx="12" cy="12" r="12" fill="#C1272D" />
        <path d="M12 7.2l1.1 3.4h3.6l-2.9 2.1 1.1 3.4-2.9-2.1-2.9 2.1 1.1-3.4-2.9-2.1h3.6Z" fill="none" stroke="#006233" strokeWidth="1.2" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" className="shrink-0 rounded-full border border-black/10" aria-hidden="true">
      <clipPath id="flag-es"><circle cx="12" cy="12" r="12" /></clipPath>
      <g clipPath="url(#flag-es)">
        <rect width="24" height="6" y="0" fill="#AA151B" />
        <rect width="24" height="12" y="6" fill="#F1BF00" />
        <rect width="24" height="6" y="18" fill="#AA151B" />
      </g>
    </svg>
  );
}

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
        <span className="inline-flex items-center gap-2.5">
          <FlagIcon locale={l} />
          <span>{names[l]}</span>
        </span>
        {l === locale ? <Check size={16} strokeWidth={1.75} aria-hidden /> : null}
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
