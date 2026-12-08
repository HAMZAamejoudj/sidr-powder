# Google Search updates & official guidance — research log

Research date: 2026-12-08. Primary source: Google Search Status Dashboard ranking history (https://status.search.google.com/), cross-checked with Search Engine Journal / Search Engine Land coverage.

| Update | Start | Duration / status (per dashboard) |
|---|---|---|
| November 2026 core update | 10 Nov 2026 | Completed 24 Nov 2026 (reported by Rank Math tracker; confirm on dashboard) |
| September 2026 spam update | Sep 2026 | Listed by trackers; confirm on dashboard |
| August 2026 spam update | 18 Aug 2026 | ~2 days 16 h |
| June 2026 spam update | 24 Jun 2026 | ~2 days 1 h |
| May 2026 core update | 21 May 2026 | ~11 days 21 h (completed 2 Jun) |
| March 2026 core update | 27 Mar 2026 | ~12 days (completed 8 Apr) |
| March 2026 spam update | 24 Mar 2026 | ~19.5 h |
| February 2026 Discover core update | 5 Feb 2026 | ~22 days |
| December 2025 core update | 11 Dec 2025 | ~18 days |

Google has also documented that core ranking improvements happen continuously, not only in named updates — so ranking movement on a given day may have no dashboard entry.

## What this means for sidrpowder.com

Nothing in the 2026 updates rewards tricks; they reinforce the existing documentation:

- **Helpful, people-first content** (developers.google.com/search/docs/fundamentals/creating-helpful-content): original information, clear sourcing, expertise. → Species-level accuracy, cited sources, graded evidence, no filler.
- **Spam policies** (developers.google.com/search/docs/essentials/spam-policies): scaled content abuse, link spam, site reputation abuse. → 8 substantive articles rather than mass pages; one product page instead of duplicate format pages; no link schemes between sister domains.
- **AI features** (AI Overviews / AI Mode): Google's guidance says the same SEO fundamentals apply; there is no special markup or file required. → server-rendered HTML, clear definitions, tables, consistent entity facts.
- **Structured data**: use only markup that reflects visible content. FAQ rich results are limited to well-known government and health sites since 2023, so FAQ markup is not used for rich-result purposes here.

## Implemented technical items

See `docs/seo/technical-seo-and-geo.md`.
