import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Img } from '@/components/ui/Img';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { RichHeadline } from '@/components/ui/RichHeadline';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Faq } from '@/components/ui/Faq';
import { QuoteForm } from '@/components/forms/QuoteForm';
import { buildMetadata, localizedUrl } from '@/lib/seo/metadata';
import { JsonLd, ORG_ID } from '@/lib/seo/jsonld';
import type { Locale } from '@/i18n/routing';

type P = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'privateLabel.meta' });
  return buildMetadata({ locale, href: '/private-label', title: t('title'), description: t('description') });
}

export default async function PrivateLabelPage({ params }: P) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('privateLabel');
  const nav = await getTranslations('nav');
  const img = await getTranslations('images');
  const services = t.raw('services.items') as { title: string; text: string }[];
  const steps = t.raw('process.steps') as { title: string; text: string }[];
  const moq = t.raw('moq.rows') as { format: string; unit: string; moq: string }[];
  const url = localizedUrl(locale, '/private-label');

  return (
    <>
      <section className="container-x pt-32 md:pt-40">
        <Breadcrumbs label={nav('breadcrumb')} items={[{ name: nav('home'), href: '/', url: localizedUrl(locale, '/') }, { name: nav('privateLabel'), url }]} />
        <div className="mt-8 grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow">{t('eyebrow')}</p>
            <h1 className="headline mt-4 text-h1"><RichHeadline text={t('title')} /></h1>
            <p className="mt-6 max-w-2xl text-lead text-muted">{t('intro')}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#pl-form" className="btn btn-primary">{t('ctaStart')}</a>
              <a href="#process" className="btn btn-secondary">{t('ctaProcess')}</a>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-line bg-surface p-7">
              <p className="text-sm font-semibold text-muted">{t('moqBadge.label')}</p>
              <p className="mt-2 text-5xl font-light tracking-tight text-brand-deep">{t('moqBadge.value')}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{t('moqBadge.text')}</p>
            </div>
          </div>
        </div>
        <Img slot="privateLabel" alt={img('privateLabel')} priority sizes="100vw" className="mt-14 aspect-[21/9] rounded-[2rem]" />
      </section>

      <section className="container-x section" aria-labelledby="svc-h">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow">{t('services.eyebrow')}</p>
            <h2 id="svc-h" className="headline mt-4 text-h2"><RichHeadline text={t('services.title')} /></h2>
            <p className="mt-5 text-muted">{t('services.text')}</p>
          </div>
          <dl className="grid gap-x-10 sm:grid-cols-2 lg:col-span-8">
            {services.map((s) => (
              <div key={s.title} className="border-t border-line py-7">
                <dt className="text-lg font-semibold text-ink">{s.title}</dt>
                <dd className="mt-2 leading-relaxed text-muted">{s.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section rule bg-surface" aria-labelledby="moq-h">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow={t('moq.eyebrow')} title={t('moq.title')} intro={t('moq.text')} />
          </div>
          <div className="lg:col-span-7">
            <table className="w-full text-[0.9375rem]">
              <caption className="sr-only">{t('moq.title')}</caption>
              <thead><tr className="border-b border-ink/70 text-start">
                <th scope="col" className="pb-3 text-start font-semibold">{t('moq.cols.format')}</th>
                <th scope="col" className="pb-3 text-start font-semibold">{t('moq.cols.unit')}</th>
                <th scope="col" className="pb-3 text-start font-semibold">{t('moq.cols.moq')}</th>
              </tr></thead>
              <tbody className="divide-y divide-line">
                {moq.map((r) => <tr key={r.format}><th scope="row" className="py-4 text-start font-semibold text-ink">{r.format}</th><td className="py-4 text-muted">{r.unit}</td><td className="py-4 text-muted">{r.moq}</td></tr>)}
              </tbody>
            </table>
            <p className="mt-5 text-sm text-muted">{t('moq.note')}</p>
          </div>
        </div>
      </section>

      <section id="process" className="container-x section scroll-mt-24" aria-labelledby="proc-h">
        <SectionHeading eyebrow={t('process.eyebrow')} title={t('process.title')} intro={t('process.text')} />
        <ol className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={i} className="relative border-t border-line pt-6">
              <span className="absolute -top-px start-0 h-px w-10 bg-brand-deep" aria-hidden />
              <span className="text-sm font-semibold tabular-nums text-brand">{t('process.step', { n: i + 1 })}</span>
              <h3 className="mt-2 text-lg font-semibold text-ink">{s.title}</h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="pl-form" className="section rule scroll-mt-24" aria-labelledby="plf-h">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="plf-h" className="headline text-h2"><RichHeadline text={t('form.title')} /></h2>
            <p className="mt-5 text-muted">{t('form.text')}</p>
            <ul className="mt-8 space-y-3 text-[0.9375rem] text-ink">
              {(t.raw('form.checklist') as string[]).map((c) => <li key={c} className="flex gap-3"><span className="mt-2.5 h-1 w-3 shrink-0 bg-brand" aria-hidden />{c}</li>)}
            </ul>
          </div>
          <div className="lg:col-span-8"><QuoteForm defaultSupply="privateLabel" variant="privateLabel" /></div>
        </div>
      </section>

      <section className="container-x section-tight" aria-labelledby="plfaq-h">
        <div className="grid gap-12 lg:grid-cols-12">
          <h2 id="plfaq-h" className="headline text-h2 lg:col-span-4"><RichHeadline text={t('faqTitle')} /></h2>
          <div className="lg:col-span-8"><Faq items={t.raw('faq') as { q: string; a: string }[]} /></div>
        </div>
      </section>

      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'Service', '@id': `${url}#service`, name: t('meta.title'), description: t('meta.description'),
        serviceType: 'Private label Sidr powder', provider: { '@id': ORG_ID }, areaServed: 'Worldwide', url,
      }} />
    </>
  );
}
