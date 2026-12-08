import { ChevronRight } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { JsonLd, breadcrumbLd } from '@/lib/seo/jsonld';

type Crumb = { name: string; href?: Parameters<typeof Link>[0]['href']; url: string };

export function Breadcrumbs({ items, label }: { items: Crumb[]; label: string }) {
  return (
    <>
      <nav aria-label={label} className="text-sm text-muted">
        <ol className="flex flex-wrap items-center gap-1.5">
          {items.map((c, i) => (
            <li key={i} className="inline-flex items-center gap-1.5">
              {i > 0 && <ChevronRight size={14} strokeWidth={1.5} aria-hidden className="rtl:-scale-x-100" />}
              {c.href && i < items.length - 1 ? (
                <Link href={c.href} className="hover:text-ink">{c.name}</Link>
              ) : (
                <span aria-current="page" className="text-ink">{c.name}</span>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd data={breadcrumbLd(items.map((c) => ({ name: c.name, url: c.url })))} />
    </>
  );
}
