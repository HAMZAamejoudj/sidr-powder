// Verifies every locale has the same message keys, placeholders, pages and articles as English.
// Usage: node scripts/check-content.mjs [locale...]
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const locales = process.argv.slice(2).length ? process.argv.slice(2) : ['fr', 'ar', 'es'];
const en = JSON.parse(fs.readFileSync(path.join(root, 'messages/en.json'), 'utf8'));
let errors = 0;
const err = (m) => { errors++; console.error('✗', m); };

function walk(a, b, p, loc) {
  if (Array.isArray(a)) {
    if (!Array.isArray(b)) return err(`${loc}: ${p} should be an array`);
    if (a.length !== b.length) err(`${loc}: ${p} has ${b.length} items, expected ${a.length}`);
    a.forEach((v, i) => walk(v, b[i], `${p}[${i}]`, loc));
  } else if (a && typeof a === 'object') {
    if (!b || typeof b !== 'object') return err(`${loc}: ${p} missing/object expected`);
    for (const k of Object.keys(a)) walk(a[k], b[k], p ? `${p}.${k}` : k, loc);
    for (const k of Object.keys(b)) if (!(k in a)) err(`${loc}: extra key ${p}.${k}`);
  } else if (typeof a === 'string') {
    if (typeof b !== 'string' || !b.trim()) return err(`${loc}: ${p} missing or empty`);
    const ph = (s) => (s.match(/\{[a-z]+\b/g) || []).sort().join();
    if (ph(a) !== ph(b)) err(`${loc}: ${p} placeholders differ (${ph(a)} vs ${ph(b)})`);
    if (a.includes('<link>') && !b.includes('<link>')) err(`${loc}: ${p} lost <link> tag`);
    if ((a.match(/\*\*/g) || []).length !== (b.match(/\*\*/g) || []).length) err(`${loc}: ${p} bold markers differ`);
  }
}

const fm = (s) => Object.fromEntries((s.match(/^---\n([\s\S]*?)\n---/)?.[1] || '').split('\n').map((l) => [l.slice(0, l.indexOf(':')).trim(), l.slice(l.indexOf(':') + 1).trim()]));
const tokens = (s) => (s.match(/\]\((@[^)]+)\)/g) || []).sort().join();
const enArticles = fs.readdirSync(path.join(root, 'src/content/articles/en'));

for (const loc of locales) {
  const file = path.join(root, `messages/${loc}.json`);
  try { walk(en, JSON.parse(fs.readFileSync(file, 'utf8')), '', loc); } catch (e) { err(`${loc}: messages invalid JSON — ${e.message}`); }
  for (const pg of ['benefits.md', 'privacy.md', 'terms.md']) {
    const a = fs.readFileSync(path.join(root, 'src/content/pages/en', pg), 'utf8');
    const f = path.join(root, 'src/content/pages', loc, pg);
    if (!fs.existsSync(f)) { err(`${loc}: missing page ${pg}`); continue; }
    const b = fs.readFileSync(f, 'utf8');
    if (tokens(a) !== tokens(b)) err(`${loc}: ${pg} internal link tokens differ`);
    if (a === b) err(`${loc}: ${pg} is not translated`);
  }
  const slugs = new Set();
  for (const art of enArticles) {
    const a = fs.readFileSync(path.join(root, 'src/content/articles/en', art), 'utf8');
    const f = path.join(root, 'src/content/articles', loc, art);
    if (!fs.existsSync(f)) { err(`${loc}: missing article ${art}`); continue; }
    const b = fs.readFileSync(f, 'utf8');
    const ma = fm(a), mb = fm(b);
    for (const k of ['id', 'order', 'category', 'image', 'published', 'related', 'featured'].filter((k) => k in ma)) if (ma[k] !== mb[k]) err(`${loc}: ${art} frontmatter ${k} changed`);
    for (const k of ['slug', 'title', 'description', 'excerpt']) if (!mb[k]) err(`${loc}: ${art} missing ${k}`);
    if (mb.slug && !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(mb.slug)) err(`${loc}: ${art} slug must be lowercase ascii-hyphen`);
    if (slugs.has(mb.slug)) err(`${loc}: duplicate slug ${mb.slug}`); slugs.add(mb.slug);
    if (tokens(a) !== tokens(b)) err(`${loc}: ${art} internal link tokens differ`);
    if (a === b || ma.title === mb.title) err(`${loc}: ${art} looks untranslated`);
  }
}
console.log(errors ? `\n${errors} problem(s)` : `✓ content consistent for: ${locales.join(', ')}`);
process.exit(errors ? 1 : 0);
