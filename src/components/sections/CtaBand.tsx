import { getTranslations } from 'next-intl/server';
import { ArrowUpRight, Mail } from 'lucide-react';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { Link } from '@/i18n/navigation';
import { Img } from '@/components/ui/Img';
import { RichHeadline } from '@/components/ui/RichHeadline';
import { whatsappUrl, facts } from '@/content/business-facts';

export async function CtaBand({ title }: { title?: string }) {
  const t = await getTranslations('cta');
  const alt = await getTranslations('images');
  return (
    <section className="container-x section-tight" aria-labelledby="cta-title">
      <div className="relative isolate overflow-hidden rounded-[2rem] bg-brand-deep px-6 py-16 text-white sm:px-14 md:py-20">
        <Img slot="leaves" alt={alt('leaves')} fill sizes="100vw" className="!absolute inset-0 -z-10 opacity-25 mix-blend-luminosity" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-deep via-brand-deep/90 to-brand-deep/40 rtl:bg-gradient-to-l" />
        <div className="max-w-2xl">
          <h2 id="cta-title" className="headline text-h2"><RichHeadline text={title || t('title')} /></h2>
          <p className="mt-5 text-lead text-white/80">{t('text')}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/contact" className="btn bg-white text-brand-deep hover:bg-sage">{t('quote')} <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden className="rtl:-scale-x-100" /></Link>
            <a href={whatsappUrl(t('waText'))} className="btn glass-dark btn-ghost-light" rel="noopener"><WhatsAppIcon size={16} />WhatsApp</a>
            <a href={`mailto:${facts.email.value}`} className="btn btn-ghost-light underline-offset-4 hover:underline"><Mail size={16} strokeWidth={1.75} aria-hidden />{t('email')}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
