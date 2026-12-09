import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Mail, Phone, MapPin } from 'lucide-react';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { RichHeadline } from '@/components/ui/RichHeadline';
import { QuoteForm } from '@/components/forms/QuoteForm';
import { buildMetadata, localizedUrl } from '@/lib/seo/metadata';
import { JsonLd, webPageLd } from '@/lib/seo/jsonld';
import { facts, whatsappUrl } from '@/content/business-facts';
import type { Locale } from '@/i18n/routing';

type P = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'contact.meta' });
  return buildMetadata({ locale, href: '/contact', title: t('title'), description: t('description') });
}

export default async function ContactPage({ params }: P) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('contact');
  const nav = await getTranslations('nav');
  const url = localizedUrl(locale, '/contact');
  const items = [
    { icon: Mail, label: t('email'), value: facts.email.value, href: `mailto:${facts.email.value}`, ltr: true },
    { icon: Phone, label: t('phone'), value: facts.phone.value, href: `tel:${facts.phone.value.replace(/\s/g, '')}`, ltr: true },
    { icon: WhatsAppIcon, label: 'WhatsApp', value: t('whatsappValue'), href: whatsappUrl(t('waText')) },
    { icon: MapPin, label: t('address'), value: t('addressValue') },
  ];
  return (
    <>
      <section className="container-x pt-32 md:pt-40">
        <Breadcrumbs label={nav('breadcrumb')} items={[{ name: nav('home'), href: '/', url: localizedUrl(locale, '/') }, { name: nav('contact'), url }]} />
      </section>
      <section className="container-x section-tight pt-8">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h1 className="headline text-h1"><RichHeadline text={t('title')} /></h1>
            <p className="mt-6 text-lead text-muted">{t('intro')}</p>
            <ul className="mt-10 divide-y divide-line border-y border-line">
              {items.map(({ icon: Icon, label, value, href, ltr }) => (
                <li key={label} className="flex gap-4 py-5">
                  <Icon size={20} strokeWidth={1.5} className="mt-0.5 shrink-0 text-brand" aria-hidden />
                  <div>
                    <p className="text-sm text-muted">{label}</p>
                    {href ? <a href={href} className="font-semibold text-ink hover:text-brand-deep" dir={ltr ? 'ltr' : undefined} rel="noopener">{value}</a> : <p className="font-semibold text-ink">{value}</p>}
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm leading-relaxed text-muted">{t('company')}</p>
          </div>
          <div className="lg:col-span-8">
            <h2 className="sr-only">{t('formTitle')}</h2>
            <QuoteForm />
          </div>
        </div>
      </section>
      <JsonLd data={webPageLd({ url, name: t('meta.title'), description: t('meta.description'), locale, type: 'ContactPage' })} />
    </>
  );
}
