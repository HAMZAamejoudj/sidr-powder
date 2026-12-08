'use client';
import { useId, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { CheckCircle2, AlertCircle, Loader2, Send } from 'lucide-react';
import { quoteSchema, supplyTypes } from '@/lib/validation/quote';
import { WEB3FORMS_KEY } from '@/content/site';
import { Link } from '@/i18n/navigation';
import clsx from 'clsx';

type Status = 'idle' | 'sending' | 'success' | 'error' | 'unconfigured';

/**
 * Submits to Web3Forms from the browser (their free plan only accepts browser submissions).
 * Validation: the shared Zod schema runs before sending; Web3Forms validates again server-side
 * and enforces the access key, the honeypot and its rate limits. Success is shown ONLY when
 * Web3Forms answers { success: true }.
 */
export function QuoteForm({ defaultSupply = 'notSure', variant = 'quote' }: { defaultSupply?: (typeof supplyTypes)[number]; variant?: 'quote' | 'privateLabel' }) {
  const t = useTranslations('forms');
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>('idle');
  const [serverMsg, setServerMsg] = useState('');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (fd.get('botcheck')) return; // honeypot
    const raw = Object.fromEntries(fd.entries());
    const parsed = quoteSchema.safeParse({ ...raw, consent: raw.consent === 'on' });
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const k = String(issue.path[0]);
        if (!errs[k]) errs[k] = issue.message;
      }
      setErrors(errs);
      const first = formRef.current?.querySelector<HTMLElement>(`[name="${Object.keys(errs)[0]}"]`);
      first?.focus();
      return;
    }
    setErrors({});
    if (!WEB3FORMS_KEY) { setStatus('unconfigured'); return; }
    setStatus('sending');
    try {
      const d = parsed.data;
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `[SidrPowder] ${variant === 'privateLabel' ? 'Private label' : 'Quote'} request — ${d.company} (${d.country})`,
          from_name: 'SidrPowder.com',
          replyto: d.email,
          botcheck: '',
          'Full name': d.name, Company: d.company, Email: d.email, Country: d.country, Telephone: d.phone || '-',
          'Supply type': t(`supply.${d.supply}`), 'Estimated quantity': d.quantity || '-',
          'Packaging preferences': d.packaging || '-', 'Private-label requirements': d.privateLabel || '-',
          Message: d.message, 'Page language': document.documentElement.lang, 'Page URL': window.location.href,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.success === true) { setStatus('success'); formRef.current?.reset(); }
      else { setStatus('error'); setServerMsg(json?.message || json?.body?.message || ''); }
    } catch {
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <div role="status" className="rounded-3xl border border-line bg-surface p-8 sm:p-10">
        <CheckCircle2 size={28} strokeWidth={1.5} className="text-brand" aria-hidden />
        <h3 className="mt-4 text-h3 font-semibold text-ink">{t('successTitle')}</h3>
        <p className="mt-3 max-w-lg leading-relaxed text-muted">{t('successText')}</p>
        <button type="button" className="btn btn-secondary mt-7" onClick={() => setStatus('idle')}>{t('another')}</button>
      </div>
    );
  }

  const field = (name: string, opts: { type?: string; required?: boolean; autoComplete?: string; textarea?: boolean; rows?: number; dir?: 'ltr' } = {}) => {
    const id = `${uid}-${name}`;
    const err = errors[name];
    const common = {
      id, name, 'aria-invalid': err ? ('true' as const) : undefined, 'aria-describedby': err ? `${id}-err` : undefined,
      required: opts.required, autoComplete: opts.autoComplete, className: clsx('field', opts.textarea && 'min-h-32 resize-y'), dir: opts.dir,
    };
    return (
      <div>
        <label htmlFor={id} className="field-label">{t(`fields.${name}`)}{opts.required ? <span aria-hidden className="text-brand"> *</span> : <span className="font-normal text-muted"> ({t('optional')})</span>}</label>
        {opts.textarea ? <textarea {...common} rows={opts.rows || 5} /> : <input {...common} type={opts.type || 'text'} />}
        {err && <p id={`${id}-err`} className="field-error">{t(`errors.${err}`)}</p>}
      </div>
    );
  };

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="rounded-3xl border border-line bg-surface p-6 sm:p-10" aria-describedby={`${uid}-req`}>
      <p id={`${uid}-req`} className="mb-7 text-sm text-muted">{t('required')}</p>
      <div className="grid gap-5 sm:grid-cols-2">
        {field('name', { required: true, autoComplete: 'name' })}
        {field('company', { required: true, autoComplete: 'organization' })}
        {field('email', { type: 'email', required: true, autoComplete: 'email', dir: 'ltr' })}
        {field('country', { required: true, autoComplete: 'country-name' })}
        {field('phone', { type: 'tel', autoComplete: 'tel', dir: 'ltr' })}
        <div>
          <label htmlFor={`${uid}-supply`} className="field-label">{t('fields.supply')}<span aria-hidden className="text-brand"> *</span></label>
          <select id={`${uid}-supply`} name="supply" defaultValue={defaultSupply} className="field" aria-invalid={errors.supply ? 'true' : undefined}>
            {supplyTypes.map((s) => <option key={s} value={s}>{t(`supply.${s}`)}</option>)}
          </select>
        </div>
        {field('quantity')}
        {field('packaging')}
        <div className="sm:col-span-2">{field('privateLabel', { textarea: true, rows: 3 })}</div>
        <div className="sm:col-span-2">{field('message', { required: true, textarea: true })}</div>
      </div>
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <div className="mt-6">
        <label className="flex items-start gap-3 text-sm leading-relaxed text-muted">
          <input type="checkbox" name="consent" className="mt-1 h-4 w-4 shrink-0 accent-[#30452D]" aria-invalid={errors.consent ? 'true' : undefined} aria-describedby={errors.consent ? `${uid}-consent-err` : undefined} />
          <span>{t.rich('consent', { link: (c) => <Link href="/privacy-policy" className="font-semibold text-brand-deep underline underline-offset-2">{c}</Link> })}</span>
        </label>
        {errors.consent && <p id={`${uid}-consent-err`} className="field-error">{t('errors.consent')}</p>}
      </div>
      {(status === 'error' || status === 'unconfigured') && (
        <div role="alert" className="mt-6 flex gap-3 rounded-2xl bg-[#f8ece8] p-4 text-sm text-[#7a2e20]">
          <AlertCircle size={18} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden />
          <p>{status === 'unconfigured' ? t('unconfigured') : t('errorText')}{serverMsg ? ` (${serverMsg})` : ''}</p>
        </div>
      )}
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
          {status === 'sending' ? <Loader2 size={16} className="animate-spin" aria-hidden /> : <Send size={16} strokeWidth={1.75} aria-hidden className="rtl:-scale-x-100" />}
          {status === 'sending' ? t('sending') : variant === 'privateLabel' ? t('submitPl') : t('submit')}
        </button>
        <p className="text-sm text-muted">{t('response')}</p>
      </div>
    </form>
  );
}
