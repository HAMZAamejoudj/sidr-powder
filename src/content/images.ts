/**
 * Image manifest. Every image on the site is referenced by slot.
 * `placeholder: true` = neutral generated image awaiting an original company photo.
 * To replace: drop the original at the same path (same name) and set placeholder: false.
 * Alt text lives in messages/<locale>.json under "images.<slot>".
 */
export interface ImageSlot {
  src: string;
  width: number;
  height: number;
  placeholder: boolean;
}

export const images = {
  hero1: { src: '/images/hero/hero-sidr-powder.webp', width: 1024, height: 1024, placeholder: false },
  hero2: { src: '/images/hero/hero-bulk-supply.webp', width: 1024, height: 1024, placeholder: false },
  hero3: { src: '/images/hero/hero-private-label.webp', width: 1024, height: 768, placeholder: false },
  product: { src: '/images/products/sidr-powder.webp', width: 1024, height: 1024, placeholder: false },
  productTexture: { src: '/images/products/sidr-leaves-dried.webp', width: 1024, height: 1024, placeholder: false },
  leaves: { src: '/images/botanical/sidr-powder-kraft-pouch.webp', width: 1024, height: 1024, placeholder: false },
  bulk: { src: '/images/hero/hero-bulk-supply.webp', width: 1024, height: 1024, placeholder: false },
  privateLabel: { src: '/images/hero/hero-private-label.webp', width: 1024, height: 768, placeholder: false },
  blog1: { src: '/images/products/sidr-leaves-dried.webp', width: 1024, height: 1024, placeholder: false },
  blog2: { src: '/images/blog/cover-hair.webp', width: 1024, height: 1024, placeholder: false },
  blog3: { src: '/images/blog/cover-sourcing-scoop.webp', width: 1024, height: 1024, placeholder: false },
  blog4: { src: '/images/blog/cover-formulation.webp', width: 815, height: 1024, placeholder: false },
  blog5: { src: '/images/blog/sidr-vs-henna-powder.webp', width: 1024, height: 1024, placeholder: false },
  blog6: { src: '/images/products/sidr-powder.webp', width: 1024, height: 1024, placeholder: false },
  blog7: { src: '/images/hero/hero-bulk-supply.webp', width: 1024, height: 1024, placeholder: false },
  blog8: { src: '/images/hero/hero-private-label.webp', width: 1024, height: 768, placeholder: false },
} satisfies Record<string, ImageSlot>;

export type ImageKey = keyof typeof images;

/** Set to a path (e.g. '/images/brand/logo.png') once the original logo is in place. */
export const LOGO: { src: string; width: number; height: number } | null = {
  src: '/sidr-powder-logo.svg',
  width: 940,
  height: 382,
};
