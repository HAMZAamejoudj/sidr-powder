import { Plus } from 'lucide-react';
import { JsonLd } from '@/lib/seo/jsonld';

export function Faq({ items, withSchema = false }: { items: { q: string; a: string }[]; withSchema?: boolean }) {
  return (
    <>
      <div className="divide-y divide-line border-y border-line">
        {items.map((it, i) => (
          <details key={i} className="group py-1">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-[1.0625rem] font-semibold text-ink [&::-webkit-details-marker]:hidden">
              <span>{it.q}</span>
              <Plus size={20} strokeWidth={1.5} aria-hidden className="mt-0.5 shrink-0 text-brand transition-transform duration-300 group-open:rotate-45" />
            </summary>
            <p className="max-w-3xl pb-6 pe-10 leading-relaxed text-muted">{it.a}</p>
          </details>
        ))}
      </div>
      {withSchema && (
        <JsonLd data={{ '@context': 'https://schema.org', '@type': 'FAQPage',
          mainEntity: items.map((it) => ({ '@type': 'Question', name: it.q, acceptedAnswer: { '@type': 'Answer', text: it.a } })) }} />
      )}
    </>
  );
}
