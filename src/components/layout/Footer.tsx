import { getTranslations, getLocale } from 'next-intl/server';
import { Mail, Phone, MessageCircle, MapPin } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { Logo } from '@/components/ui/Logo';
import { facts, whatsappUrl } from '@/content/business-facts';
import { routing, type Locale } from '@/i18n/routing';

const langNames: Record<Locale, string> = { en: 'English', fr: 'Français', ar: 'العربية', es: 'Español' };

export async function Footer() {
  const t = await getTranslations('footer');
  const nav = await getTranslations('nav');
  const locale = (await getLocale()) as Locale;
  const year = new Date().getFullYear();
  return (
    <footer className="mt-8 border-t border-line bg-surface">
      <div className="container-x grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <Logo />
          <p className="mt-5 max-w-sm text-[0.9375rem] leading-relaxed text-muted">{t('about')}</p>
          <p className="mt-4 text-sm text-muted">
            {t('partOf')}{' '}
            <a href={facts.sisterSite.value} className="font-semibold text-brand-deep underline decoration-line-strong underline-offset-4 hover:decoration-current" rel="noopener">
              Moroccan Organica
            </a>
          </p>
        </div>
        <nav className="md:col-span-2" aria-label={t('navTitle')}>
          <h2 className="text-sm font-semibold text-ink">{t('navTitle')}</h2>
          <ul className="mt-4 space-y-2.5 text-[0.9375rem] text-muted">
            {(['/', '/products', '/private-label', '/benefits', '/blog', '/contact'] as const).map((h, i) => (
              <li key={h}><Link href={h} className="hover:text-ink">{nav((['home', 'products', 'privateLabel', 'benefits', 'blog', 'contact'] as const)[i])}</Link></li>
            ))}
          </ul>
        </nav>
        <div className="md:col-span-3">
          <h2 className="text-sm font-semibold text-ink">{t('contactTitle')}</h2>
          <ul className="mt-4 space-y-3 text-[0.9375rem] text-muted">
            <li><a href={`mailto:${facts.email.value}`} className="inline-flex items-center gap-2.5 hover:text-ink"><Mail size={16} strokeWidth={1.5} aria-hidden />{facts.email.value}</a></li>
            <li><a href={`tel:${facts.phone.value.replace(/\s/g, '')}`} className="inline-flex items-center gap-2.5 hover:text-ink" dir="ltr"><Phone size={16} strokeWidth={1.5} aria-hidden />{facts.phone.value}</a></li>
            <li><a href={whatsappUrl()} className="inline-flex items-center gap-2.5 hover:text-ink" rel="noopener"><MessageCircle size={16} strokeWidth={1.5} aria-hidden />WhatsApp</a></li>
            <li className="inline-flex items-center gap-2.5"><MapPin size={16} strokeWidth={1.5} aria-hidden />{t('address')}</li>
          </ul>
        </div>
        <div className="md:col-span-3">
          <h2 className="text-sm font-semibold text-ink">{t('paymentTitle')}</h2>
          <p className="mt-4 text-[0.9375rem] leading-relaxed text-muted">{facts.paymentMethods.value.map((p) => t(`payment.${p}` as never)).join(' · ')}</p>
          <h2 className="mt-7 text-sm font-semibold text-ink">{t('shippingTitle')}</h2>
          <p className="mt-4 text-[0.9375rem] leading-relaxed text-muted" dir="ltr">{facts.shippingPartners.value.join(' · ')}</p>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="container-x flex flex-col gap-4 py-6 text-sm text-muted md:flex-row md:items-center md:justify-between">
          <p>© {year} Sidr Powder. {t('rights')}</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2" aria-label={t('languages')}>
            {routing.locales.map((l) => (
              <li key={l}><Link href="/" locale={l} hrefLang={l} lang={l} className={l === locale ? 'font-semibold text-ink' : 'hover:text-ink'}>{langNames[l]}</Link></li>
            ))}
          </ul>
          <ul className="flex gap-5">
            <li><Link href="/privacy-policy" className="hover:text-ink">{t('privacy')}</Link></li>
            <li><Link href="/terms" className="hover:text-ink">{t('terms')}</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
