import type { ReactNode } from 'react';
import { preload } from 'react-dom';
import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { routing, isRtl, type Locale } from '@/i18n/routing';
import { manrope, ARABIC_PRELOAD } from '../fonts';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { FloatingWhatsApp } from '@/components/ui/FloatingWhatsApp';
import { JsonLd, organizationLd, websiteLd } from '@/lib/seo/jsonld';
import { SITE_URL } from '@/content/site';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = { themeColor: '#F9FAF7', width: 'device-width', initialScale: 1 };

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta' });
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: t('defaultTitle'), template: `%s | Sidr Powder` },
    description: t('defaultDescription'),
    applicationName: 'Sidr Powder',
    formatDetection: { telephone: false },
    icons: { icon: '/sidr-favicon-s.svg', apple: '/sidr-favicon-s.svg' },
  };
}

const CLIENT_NAMESPACES = ['nav', 'slider', 'forms', 'blogList', 'common'] as const;

export default async function LocaleLayout({ children, params }: { children: ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const all = await getMessages();
  const clientMessages = Object.fromEntries(CLIENT_NAMESPACES.map((k) => [k, all[k]]));
  const t = await getTranslations('meta');
  if (isRtl(locale)) ARABIC_PRELOAD.forEach((href) => preload(href, { as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' }));

  return (
    <html lang={locale} dir={isRtl(locale) ? 'rtl' : 'ltr'} className={manrope.variable}>
      <body className="min-h-screen">
        <NextIntlClientProvider locale={locale as Locale} messages={clientMessages}>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <FloatingWhatsApp />
        </NextIntlClientProvider>
        <JsonLd data={[organizationLd(t('defaultDescription')), websiteLd(locale)]} />
      </body>
    </html>
  );
}
