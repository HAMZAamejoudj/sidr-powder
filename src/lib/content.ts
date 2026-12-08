import 'server-only';
import fs from 'node:fs';
import path from 'node:path';
import { Marked, type Tokens } from 'marked';
import type { Locale } from '@/i18n/routing';
import type { ImageKey } from '@/content/images';
import { getPathname } from '@/i18n/navigation';

const ROOT = path.join(process.cwd(), 'src', 'content');

export interface Heading { id: string; text: string; level: 2 | 3 }
export interface Doc { meta: Record<string, string>; html: string; headings: Heading[]; words: number }

export type ArticleCategory = 'botany' | 'usage' | 'sourcing' | 'formulation';
export interface Article {
  id: string;
  locale: Locale;
  slug: string;
  title: string;
  description: string;
  excerpt: string;
  category: ArticleCategory;
  image: ImageKey;
  published: string;
  updated: string;
  related: string[];
  featured: boolean;
  readingMinutes: number;
  order: number;
  html: string;
  headings: Heading[];
}

function parseFrontmatter(src: string): { meta: Record<string, string>; body: string } {
  const m = src.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) return { meta: {}, body: src };
  const meta: Record<string, string> = {};
  for (const line of m[1].split(/\r?\n/)) {
    const i = line.indexOf(':');
    if (i < 1) continue;
    meta[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^["']|["']$/g, '');
  }
  return { meta, body: m[2] };
}

/**
 * Internal link tokens in Markdown, resolved per locale:
 *   @/products            -> localized static route ('/fr/produits')
 *   @/products/sidr-leaf-powder
 *   @article:<id>         -> localized article URL (resolved after all articles load)
 */
const ROUTES = ['/products', '/private-label', '/benefits', '/blog', '/contact', '/privacy-policy', '/terms', '/'] as const;
function resolveHref(href: string, locale: Locale): string {
  if (href.startsWith('@article:')) return `__ARTICLE__${href.slice(9)}__`;
  if (!href.startsWith('@/')) return href;
  const [p, hash] = href.slice(1).split('#');
  const suffix = hash ? `#${hash}` : '';
  const m = p.match(/^\/products\/([^/]+)$/);
  if (m) return getPathname({ locale, href: { pathname: '/products/[slug]', params: { slug: m[1] } } }) + suffix;
  const r = ROUTES.find((x) => x === p);
  if (!r) throw new Error(`Unknown internal link token: ${href}`);
  return getPathname({ locale, href: r }) + suffix;
}

function resolveArticleTokens(html: string, locale: Locale): string {
  return html.replace(/__ARTICLE__([a-z0-9-]+)__/g, (_, id: string) => {
    const a = getArticles(locale).find((x) => x.id === id) || getArticles('en').find((x) => x.id === id);
    if (!a) throw new Error(`Unknown article link: ${id}`);
    const slug = getArticles(locale).find((x) => x.id === id)?.slug || a.slug;
    return getPathname({ locale, href: { pathname: '/blog/[slug]', params: { slug } } });
  });
}

function slugify(text: string) {
  return (
    text
      .toLowerCase()
      .normalize('NFKD')
      .replace(/[̀-ͯ]/g, '')
      .replace(/<[^>]+>/g, '')
      .replace(/[^\p{L}\p{N}]+/gu, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 80) || 'section'
  );
}

export function renderMarkdown(body: string, locale: Locale): Doc {
  const headings: Heading[] = [];
  const used = new Set<string>();
  const marked = new Marked({ gfm: true });
  marked.use({
    renderer: {
      heading(this: { parser: { parseInline: (t: Tokens.Generic[]) => string } }, token: Tokens.Heading) {
        const inner = this.parser.parseInline(token.tokens);
        if (token.depth === 2 || token.depth === 3) {
          let id = slugify(token.text);
          while (used.has(id)) id += '-2';
          used.add(id);
          headings.push({ id, text: inner.replace(/<[^>]+>/g, ''), level: token.depth as 2 | 3 });
          return `<h${token.depth} id="${id}">${inner}</h${token.depth}>`;
        }
        return `<h${token.depth}>${inner}</h${token.depth}>`;
      },
      link(this: { parser: { parseInline: (t: Tokens.Generic[]) => string } }, token: Tokens.Link) {
        const text = this.parser.parseInline(token.tokens);
        const external = /^https?:\/\//.test(token.href);
        const rel = external ? ' rel="noopener" target="_blank"' : '';
        return `<a href="${resolveHref(token.href, locale)}"${rel}>${text}</a>`;
      },
    },
  });
  const html = marked.parse(body, { async: false }) as string;
  const words = body.replace(/[#>*_`|\-\[\]()]/g, ' ').split(/\s+/).filter(Boolean).length;
  return { meta: {}, html, headings, words };
}

export function loadPage(locale: Locale, name: string): Doc {
  const file = path.join(ROOT, 'pages', locale, `${name}.md`);
  const src = fs.readFileSync(file, 'utf8');
  const { meta, body } = parseFrontmatter(src);
  const doc = renderMarkdown(body, locale);
  return { ...doc, html: resolveArticleTokens(doc.html, locale), meta };
}

const cache = new Map<Locale, Article[]>();

export function getArticles(locale: Locale): Article[] {
  if (cache.has(locale)) return cache.get(locale)!;
  const dir = path.join(ROOT, 'articles', locale);
  const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith('.md')) : [];
  const list = files
    .map((f) => {
      const { meta, body } = parseFrontmatter(fs.readFileSync(path.join(dir, f), 'utf8'));
      const doc = renderMarkdown(body, locale);
      const wpm = locale === 'ar' ? 180 : 220;
      return {
        id: meta.id || f.replace(/\.md$/, ''),
        locale,
        slug: meta.slug,
        title: meta.title,
        description: meta.description,
        excerpt: meta.excerpt || meta.description,
        category: (meta.category || 'botany') as ArticleCategory,
        image: (meta.image || 'blog1') as ImageKey,
        published: meta.published,
        updated: meta.updated || meta.published,
        related: (meta.related || '').split(',').map((s) => s.trim()).filter(Boolean),
        featured: meta.featured === 'true',
        order: Number(meta.order || 99),
        readingMinutes: Math.max(3, Math.round(doc.words / wpm)),
        html: doc.html,
        headings: doc.headings,
      } satisfies Article;
    })
    .sort((a, b) => (a.published === b.published ? a.order - b.order : a.published < b.published ? 1 : -1));
  cache.set(locale, list);
  for (const a of list) a.html = resolveArticleTokens(a.html, locale);
  return list;
}

export function getArticle(locale: Locale, slug: string) {
  return getArticles(locale).find((a) => a.slug === slug);
}

export function getArticleById(locale: Locale, id: string) {
  return getArticles(locale).find((a) => a.id === id);
}

/** Per-locale slugs for one article id (for hreflang + language switcher). */
export function articleSlugs(id: string): Record<Locale, string> {
  const out = {} as Record<Locale, string>;
  for (const l of ['en', 'fr', 'ar', 'es'] as Locale[]) {
    out[l] = getArticleById(l, id)?.slug || getArticleById('en', id)!.slug;
  }
  return out;
}
