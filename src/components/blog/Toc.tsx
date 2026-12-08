import type { Heading } from '@/lib/content';

export function Toc({ headings, title }: { headings: Heading[]; title: string }) {
  const h2 = headings.filter((h) => h.level === 2);
  if (h2.length < 3) return null;
  return (
    <nav aria-label={title}>
      <p className="text-sm font-semibold text-ink">{title}</p>
      <ol className="mt-4 space-y-2 border-s border-line text-sm">
        {h2.map((h) => (
          <li key={h.id}><a href={`#${h.id}`} className="-ms-px block border-s border-transparent py-0.5 ps-4 leading-snug text-muted hover:border-brand hover:text-ink">{h.text}</a></li>
        ))}
      </ol>
    </nav>
  );
}
