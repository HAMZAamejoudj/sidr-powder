# SidrPowder.com — Next.js website

Specialist B2B website for Sidr leaf powder (*Ziziphus lotus*, Morocco) in English, French, Arabic (RTL) and Spanish.

Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · next-intl 4 · Lucide icons · Zod · Web3Forms. Every page is statically pre-rendered.

## Run it

```bash
npm install
cp .env.example .env.local     # then fill in the values
npm run dev                    # http://localhost:3000
npm run build && npm start     # production build
npm run typecheck && npm run lint && npm run check:content
```

Requires Node.js 20.9 or later.

## Environment variables

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://sidrpowder.com`, used in canonicals, hreflang and the sitemap |
| `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` | Web3Forms access key. Without it, forms show a "not configured" message and never fake a success |
| `NEXT_PUBLIC_ALLOW_INDEXING` | Set to `true` **only** for Production on Vercel. Anywhere else the site sends `noindex` and robots.txt blocks crawling |

## Deploy on Vercel

1. Import the repository in Vercel (framework: Next.js).
2. Add the three variables. In Vercel, scope `NEXT_PUBLIC_ALLOW_INDEXING=true` to **Production only**.
3. Add both `sidrpowder.com` and `www.sidrpowder.com`. The app 301-redirects www to the apex domain.
4. After DNS switches, submit `https://sidrpowder.com/sitemap.xml` in Google Search Console.

In Web3Forms, set the recipient to `orders@moroccanorganica.com`. Then send one test from each form (Contact and Private Label) and confirm the email arrives. Delivery has **not** been tested yet, because no access key was available during the build.

## Where to edit things

| What | File |
|---|---|
| Business facts (phone, MOQ, species, payment methods…) | `src/content/business-facts.ts` |
| Product data | `src/content/products.ts` |
| Interface and page copy, per language | `messages/{en,fr,ar,es}.json` |
| Benefits, Privacy and Terms pages | `src/content/pages/<locale>/*.md` |
| Blog articles | `src/content/articles/<locale>/*.md` |
| Images and the logo | `src/content/images.ts` and `public/images/` |
| Colours, type and spacing | `src/app/globals.css` (`@theme`) |
| URL paths per language | `src/i18n/routing.ts` |

### Replace the placeholder images

The images in `public/images/` are neutral illustrations. To use the originals:

1. Save each original over the placeholder, using the same file name. For example, `sidr.jpg` becomes `public/images/products/sidr-powder.jpg`.
2. If the size differs, update `width` and `height` in `src/content/images.ts`, and set `placeholder: false`.
3. For the logo, save it as `public/images/brand/logo.png` and set `LOGO` in `src/content/images.ts`.

### Add an article

1. Create `src/content/articles/en/<id>.md` with the same frontmatter as the existing articles (`id`, `slug`, `order`, `title`, `description`, `excerpt`, `category`, `image`, `published`, `related`).
2. Add the translated file with the **same file name and id** to `fr/`, `ar/` and `es/`. Each language may use its own `slug`.
3. For internal links, use tokens so URLs stay correct in every language: `[text](@/products/sidr-leaf-powder)`, `[text](@/private-label)` or `[text](@article:<id>)`.
4. Run `npm run check:content`.

## Reports

All reports are in `docs/`: site audit and asset inventory, business facts that still need owner approval, competitor analysis, keyword map, Google update log, technical SEO and GEO, backlink plan, editorial roadmap, measurement plan, and the QA report.
