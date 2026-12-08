# Technical SEO & GEO implementation

## Implemented

| Item | Implementation |
|---|---|
| Rendering | Next.js 16 App Router; every page statically pre-rendered (SSG) — full HTML without JavaScript |
| URLs | EN at root (`/products`), FR `/fr/produits`, AR `/ar/products`, ES `/es/productos`; localized article slugs for FR/ES; AR uses Latin slugs |
| Language handling | No auto-redirect (`localeDetection: false`); `/` always serves the English homepage immediately |
| `<html lang dir>` | Per locale; Arabic `dir="rtl"` with IBM Plex Sans Arabic |
| Canonicals | Self-referencing absolute canonical per page (`src/lib/seo/metadata.ts`) |
| Hreflang | Reciprocal `en`, `fr`, `ar`, `es` + `x-default` (EN) on every page, incl. articles with different slugs |
| Sitemap | `/sitemap.xml` — every URL in all 4 languages with `xhtml:link` alternates |
| Robots | `/robots.txt` — production allows all; any deployment without `NEXT_PUBLIC_ALLOW_INDEXING=true` disallows all and adds `noindex` (staging protection) |
| Metadata | Unique title + description per page and language; Open Graph + Twitter cards |
| Headings | One H1 per page (homepage H1 = slide 1 headline; other slides use H2) |
| Breadcrumbs | Visible + `BreadcrumbList` JSON-LD on all inner pages |
| Structured data | `Organization`, `WebSite` (global); `WebPage`/`CollectionPage`/`ContactPage`; `Product` (no Offer/Rating — none exist); `Service` (private label); `BlogPosting`; `ItemList` |
| Status codes | Unknown routes → real 404 with branded page; unknown article/product slugs → 404 (`dynamicParams = false`) |
| Redirects | www → apex 301; legacy `/assets/img/*` and `/index.html` 301 |
| Images | `next/image` with AVIF/WebP, responsive `sizes`, explicit dimensions (no CLS), priority only on LCP image |
| Fonts | Self-hosted Manrope (variable) + IBM Plex Sans Arabic via `next/font/local`, `display: swap`, Arabic not preloaded on Latin pages |
| Security headers | nosniff, referrer policy, frame options, permissions policy |

## GEO (AI search) — what we did and what we don't promise

Done: direct definitional answers near the top of pages; consistent entity facts (species, origin, MOQ) from one data file; comparison tables in HTML; cited primary sources; server-rendered HTML; AI crawlers allowed in robots.txt; `/llms.txt` summary.

Not promised: inclusion or citation in AI Overviews, AI Mode, ChatGPT, Gemini, Perplexity or Copilot. `llms.txt` is an informal convention with no confirmed use by major providers. FAQ markup is not a ranking lever.

**Owner decision needed:** whether to block AI training crawlers (e.g. `GPTBot`, `Google-Extended`, `CCBot`) while keeping search crawlers. Edit `src/app/robots.ts`.

## Search Console checklist after launch

1. Verify `sidrpowder.com` as a Domain property (DNS).
2. Submit `https://sidrpowder.com/sitemap.xml`.
3. Inspect `/`, `/fr`, `/ar`, `/es` and one article per language.
4. Check the International Targeting / hreflang reports and Page indexing after 2–4 weeks.
5. Add the same in Bing Webmaster Tools (import from GSC).
