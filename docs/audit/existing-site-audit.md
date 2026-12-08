# Existing website audit — sidrpowder.com

Research date: 2026-12-08. Method: page fetch of https://sidrpowder.com/ (the build environment's shell cannot reach the domain, so binary assets could not be downloaded).

## 1. What exists today

A single-page landing site.

| Item | Finding |
|---|---|
| Title | "Pure Sidr Powder for Hair and Skin" |
| Meta description | 100% pure, finely ground, chemical-free Sidr powder for hair and skin care |
| Sections (anchors) | `#top`, `#hero`, `#manufacturer`, `#wholesale`, `#why-us`, `#contact` |
| Hero | "100% Natural Sidr Powder"; stats: 100% pure leaves, 0 chemical additives, daily gentle care, multi-use |
| Content | Sourcing & quality, benefits (hair cleanser, scalp balance, skin cleansing, masks), why-choose (3 points), About Us, bulk/export (wholesale, bulk, private label, custom packaging, logistics) |
| Form | None. Ordering by WhatsApp and email only |
| Brand link | Hero heading links to https://www.moroccanorganica.com/ |

## 2. Contact details found

| Item | Value | Used on new site |
|---|---|---|
| Phone / WhatsApp | +212 648 273 228 | Yes |
| WhatsApp links | `https://wa.me/+212648273228`, `https://wa.me/212648273228` | Normalised to `https://wa.me/212648273228` |
| Email | orders@moroccanorganica.com | Yes |
| Address | "Manufacturing Facility, Industrial Zone, Morocco" | Shown as "Morocco" only — **needs full address** |
| Instagram | https://www.instagram.com/moroccanorganic/ | Yes (schema sameAs) |
| Facebook | https://www.facebook.com/moroccanorganica/ | Yes (schema sameAs) |
| TikTok | https://www.tiktok.com/@moroccanbeauty_shop | Yes (schema sameAs) |

## 3. Asset inventory

Originals could not be downloaded from this environment. The new site uses clearly illustrative placeholders at the paths below; drop the originals in with the same file names (or update `src/content/images.ts`).

| Original file | Source URL | Dimensions | Intended use | Destination in new site | Status |
|---|---|---|---|---|---|
| logo.png | https://sidrpowder.com/assets/img/logo.png | unknown | Header, footer | `public/images/brand/logo.png` → set `LOGO` in `src/content/images.ts` | **Needed from owner** |
| sidr.jpg | https://sidrpowder.com/assets/img/sidr.jpg | unknown | Product hero, gallery | `public/images/products/sidr-powder.jpg` | **Needed from owner** |
| Payment logos (tijaribank, western_union, moneygram, wise, credit, strip) | `/assets/img/*` | unknown | Footer | Not reused (third-party trademarks); payment methods listed as text | Text only |
| Shipping logos (fedex, aramex, tnt, ems, chronopost, dhl) | `/assets/img/*` | unknown | Footer | Not reused; carriers listed as text | Text only |

Additional authentic photos requested (none exist on the current site): Sidr leaves/shrub, powder close-up, bulk sacks, private-label packaging, preparation process. Placeholder slots: `hero-sidr-powder.jpg`, `hero-bulk-supply.jpg`, `hero-private-label.jpg`, `sidr-powder-texture.jpg`, `sidr-leaves.jpg`, `bulk-sacks.jpg`, `private-label.jpg`, 4 blog covers, `og-default.jpg`.

## 4. Claims review

| Existing claim | Decision on new site | Reason |
|---|---|---|
| "100% pure" | Not used as a headline claim; product described as ground Sidr leaves; composition confirmed via spec sheet on request | No spec sheet / COA seen |
| "0 chemical additives", "chemical-free" | Not used ("chemical-free" is also scientifically meaningless) | Same |
| "Daily gentle care" | Not used; no frequency prescribed | No basis for universal frequency |
| "Supports stronger roots and shine", "strengthens" | Removed | No evidence for Sidr leaf powder; borderline medicinal |
| "Scalp balance" | Replaced with neutral scalp-washing wording | Avoid therapeutic claim |
| "Cleanses without stripping oils" | Replaced with "mild, low-foam wash" | Saponins support mild cleansing, not the comparative claim |
| Manufacturing facility | Not claimed | No facility details provided |
| Wholesale / bulk / private label / custom packaging / logistics | Kept | Owner-confirmed business lines; PL MOQ 50 pcs confirmed |

## 5. URL inventory and migration

| Old URL | New URL | Action |
|---|---|---|
| `/` | `/` (English home) | Kept — root serves the full styled homepage directly, no language gate |
| `/#hero`, `/#manufacturer`, `/#wholesale`, `/#why-us`, `/#contact` | Same page; fragments are not sent to servers | No redirect possible or needed |
| `/index.html` | `/` | 301 in `next.config.ts` |
| `/assets/img/logo.png` | `/images/brand/logo.png` | 301 (preserves any image backlinks) |
| `/assets/img/sidr.jpg` | `/images/products/sidr-powder.jpg` | 301 |
| `www.sidrpowder.com/*` | `sidrpowder.com/*` | 301 host redirect (canonical host = apex) |

Search Console: keep the existing property (domain property recommended). After launch, submit `https://sidrpowder.com/sitemap.xml`.
