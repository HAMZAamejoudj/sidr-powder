'use client';
import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { Link, usePathname } from '@/i18n/navigation';
import { Logo } from '@/components/ui/Logo';
import { LanguageSwitcher } from '@/components/navigation/LanguageSwitcher';
import clsx from 'clsx';

const NAV = [
  { href: '/', key: 'home' },
  { href: '/products', key: 'products' },
  { href: '/private-label', key: 'privateLabel' },
  { href: '/benefits', key: 'benefits' },
  { href: '/blog', key: 'blog' },
  { href: '/contact', key: 'contact' },
] as const;

export function Header() {
  const t = useTranslations('nav');
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  // Close the mobile menu on navigation (state adjustment during render, no effect needed)
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) { setLastPath(pathname); setOpen(false); }
  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:font-semibold">
        {t('skip')}
      </a>
      <div className={clsx('mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-4 rounded-full ps-5 pe-2.5 transition-all duration-500',
        scrolled || open ? 'glass' : 'border border-transparent bg-transparent')}>
        <Link href="/" className="shrink-0"><Logo /></Link>
        <nav aria-label={t('main')} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV.map((n) => (
              <li key={n.key}>
                <Link href={n.href} aria-current={isActive(n.href) ? 'page' : undefined}
                  className={clsx('relative rounded-full px-3.5 py-2 text-[0.9375rem] font-medium transition-colors',
                    isActive(n.href) ? 'text-brand-deep' : 'text-muted hover:text-ink')}>
                  {t(n.key)}
                  {isActive(n.href) && <span className="absolute inset-x-0 bottom-0.5 mx-auto block h-px w-4 bg-brand" aria-hidden />}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <div className="hidden sm:block"><LanguageSwitcher /></div>
          <Link href="/contact" className="btn btn-primary btn-sm hidden md:inline-flex">
            {t('quote')} <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden className="rtl:-scale-x-100" />
          </Link>
          <button type="button" className="glass inline-flex h-10 w-10 items-center justify-center rounded-full lg:hidden"
            aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? t('close') : t('menu')} onClick={() => setOpen((o) => !o)}>
            {open ? <X size={20} strokeWidth={1.75} /> : <Menu size={20} strokeWidth={1.75} />}
          </button>
        </div>
      </div>
      {open && (
        <div id="mobile-menu" className="glass mx-auto mt-2 max-h-[calc(100dvh-6rem)] max-w-[1360px] overflow-y-auto rounded-3xl p-3 lg:hidden">
          <nav aria-label={t('main')}>
            <ul>
              {NAV.map((n) => (
                <li key={n.key}>
                  <Link href={n.href} aria-current={isActive(n.href) ? 'page' : undefined}
                    className={clsx('flex items-center justify-between rounded-2xl px-4 py-3.5 text-lg', isActive(n.href) ? 'bg-sage font-semibold text-brand-deep' : 'text-ink')}>
                    {t(n.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="rule mt-3 px-1 pt-3"><LanguageSwitcher variant="list" /></div>
          <Link href="/contact" className="btn btn-primary mt-3 w-full">{t('quote')}</Link>
        </div>
      )}
    </header>
  );
}
