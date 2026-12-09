import { getTranslations, getLocale } from 'next-intl/server';
import { Mail, Phone, MapPin } from 'lucide-react';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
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
            <li><a href={whatsappUrl()} className="inline-flex items-center gap-2.5 hover:text-ink" rel="noopener"><WhatsAppIcon size={16} />WhatsApp</a></li>
            <li className="inline-flex items-center gap-2.5"><MapPin size={16} strokeWidth={1.5} aria-hidden />{t('address')}</li>
          </ul>
        </div>
        <div className="md:col-span-3">
          <h2 className="text-sm font-semibold text-ink">{t('paymentTitle')}</h2>
          <div className="mt-4 flex flex-wrap items-center gap-2.5" dir="ltr">
            {/* Bank transfer */}
            <span aria-label="Bank transfer" className="group relative inline-flex h-10 items-center justify-center rounded-lg border border-line bg-white px-3.5 shadow-2xs">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M20 10v11M8 14v3M12 14v3M16 14v3" />
              </svg>
              <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-ink px-2 py-0.5 text-xs font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">Bank transfer</span>
            </span>
            {/* Western Union */}
            <span aria-label="Western Union" className="group relative inline-flex h-10 items-center justify-center rounded-lg border border-line bg-[#FFDD00] px-3.5 shadow-2xs">
              <svg width="32" height="20" viewBox="0 0 36 20" aria-hidden="true">
                <text x="18" y="15" textAnchor="middle" fontFamily="system-ui,sans-serif" fontWeight="900" fontSize="14" fill="#111">WU</text>
              </svg>
              <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-ink px-2 py-0.5 text-xs font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">Western Union</span>
            </span>
            {/* MoneyGram */}
            <span aria-label="MoneyGram" className="group relative inline-flex h-10 items-center justify-center rounded-lg border border-line bg-white px-3.5 shadow-2xs">
              <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="10" fill="#E31837" />
                <path d="M7 15V9l5 4 5-4v6" fill="none" stroke="#FFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-ink px-2 py-0.5 text-xs font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">MoneyGram</span>
            </span>
            {/* Wise */}
            <span aria-label="Wise" className="group relative inline-flex h-10 items-center justify-center rounded-lg border border-line bg-[#9FE870] px-3.5 shadow-2xs">
              <svg width="24" height="20" viewBox="0 0 24 20" aria-hidden="true">
                <path d="M5 4l3.5 5L4 14h6.5l2-3.5L15 16h3.5L12 4H5z" fill="#163300" />
              </svg>
              <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-ink px-2 py-0.5 text-xs font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">Wise</span>
            </span>
            {/* Credit card (Visa / Mastercard) */}
            <span aria-label="Credit card" className="group relative inline-flex h-10 items-center justify-center rounded-lg border border-line bg-white px-3.5 shadow-2xs">
              <svg width="32" height="20" viewBox="0 0 28 18" aria-hidden="true">
                <circle cx="10" cy="9" r="7" fill="#EB001B" />
                <circle cx="18" cy="9" r="7" fill="#F79E1B" fillOpacity="0.85" />
              </svg>
              <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-ink px-2 py-0.5 text-xs font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">Credit card</span>
            </span>
          </div>

          <h2 className="mt-7 text-sm font-semibold text-ink">{t('shippingTitle')}</h2>
          <div className="mt-4 flex flex-wrap items-center gap-2.5" dir="ltr">
            {/* DHL */}
            <span aria-label="DHL" className="group relative inline-flex h-10 items-center justify-center rounded-lg border border-line bg-[#FFCC00] px-3.5 shadow-2xs">
              <svg width="42" height="18" viewBox="0 0 44 16" aria-hidden="true">
                <text x="22" y="13" textAnchor="middle" fontFamily="system-ui,sans-serif" fontWeight="900" fontStyle="italic" fontSize="14" fill="#D40511">DHL</text>
              </svg>
              <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-ink px-2 py-0.5 text-xs font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">DHL</span>
            </span>
            {/* FedEx */}
            <span aria-label="FedEx" className="group relative inline-flex h-10 items-center justify-center rounded-lg border border-line bg-white px-3.5 shadow-2xs">
              <svg width="48" height="18" viewBox="0 0 52 16" aria-hidden="true">
                <text x="5" y="13" fontFamily="system-ui,sans-serif" fontWeight="900" fontSize="14" fill="#4D148C">Fed</text>
                <text x="30" y="13" fontFamily="system-ui,sans-serif" fontWeight="900" fontSize="14" fill="#FF6600">Ex</text>
              </svg>
              <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-ink px-2 py-0.5 text-xs font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">FedEx</span>
            </span>
            {/* Aramex */}
            <span aria-label="Aramex" className="group relative inline-flex h-10 items-center justify-center rounded-lg border border-line bg-white px-3.5 shadow-2xs">
              <svg width="56" height="18" viewBox="0 0 60 16" aria-hidden="true">
                <text x="30" y="12" textAnchor="middle" fontFamily="system-ui,sans-serif" fontWeight="800" fontSize="12" fill="#DC291E">aramex</text>
              </svg>
              <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-ink px-2 py-0.5 text-xs font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">Aramex</span>
            </span>
            {/* TNT */}
            <span aria-label="TNT" className="group relative inline-flex h-10 items-center justify-center rounded-lg border border-line bg-[#FF6600] px-3.5 shadow-2xs">
              <svg width="38" height="18" viewBox="0 0 40 16" aria-hidden="true">
                <text x="20" y="13" textAnchor="middle" fontFamily="system-ui,sans-serif" fontWeight="900" fontSize="13" fill="#FFFFFF">TNT</text>
              </svg>
              <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-ink px-2 py-0.5 text-xs font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">TNT</span>
            </span>
            {/* EMS */}
            <span aria-label="EMS" className="group relative inline-flex h-10 items-center justify-center rounded-lg border border-line bg-[#003399] px-3.5 shadow-2xs">
              <svg width="38" height="18" viewBox="0 0 40 16" aria-hidden="true">
                <text x="20" y="13" textAnchor="middle" fontFamily="system-ui,sans-serif" fontWeight="900" fontStyle="italic" fontSize="13" fill="#FFCC00">EMS</text>
              </svg>
              <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-ink px-2 py-0.5 text-xs font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">EMS</span>
            </span>
            {/* Chronopost */}
            <span aria-label="Chronopost" className="group relative inline-flex h-10 items-center justify-center rounded-lg border border-line bg-[#002D72] px-3.5 shadow-2xs">
              <svg width="68" height="18" viewBox="0 0 74 16" aria-hidden="true">
                <text x="37" y="12" textAnchor="middle" fontFamily="system-ui,sans-serif" fontWeight="800" fontSize="11" fill="#FFFFFF">chronopost</text>
              </svg>
              <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-ink px-2 py-0.5 text-xs font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">Chronopost</span>
            </span>
          </div>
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
        </div>
      </div>
    </footer>
  );
}
