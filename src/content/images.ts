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
  hero1: { src: '/images/hero/hero-sidr-powder.jpg', width: 1920, height: 1280, placeholder: true },
  hero2: { src: '/images/hero/hero-bulk-supply.jpg', width: 1920, height: 1280, placeholder: true },
  hero3: { src: '/images/hero/hero-private-label.jpg', width: 1920, height: 1280, placeholder: true },
  product: { src: '/images/products/sidr-powder.jpg', width: 1200, height: 1200, placeholder: true },
  productTexture: { src: '/images/products/sidr-powder-texture.jpg', width: 1200, height: 1200, placeholder: true },
  leaves: { src: '/images/botanical/sidr-leaves.jpg', width: 1200, height: 1500, placeholder: true },
  bulk: { src: '/images/packaging/bulk-sacks.jpg', width: 1200, height: 900, placeholder: true },
  privateLabel: { src: '/images/packaging/private-label.jpg', width: 1200, height: 900, placeholder: true },
  blog1: { src: '/images/blog/cover-botanical.jpg', width: 1600, height: 900, placeholder: true },
  blog2: { src: '/images/blog/cover-hair.jpg', width: 1600, height: 900, placeholder: true },
  blog3: { src: '/images/blog/cover-sourcing.jpg', width: 1600, height: 900, placeholder: true },
  blog4: { src: '/images/blog/cover-formulation.jpg', width: 1600, height: 900, placeholder: true },
} satisfies Record<string, ImageSlot>;

export type ImageKey = keyof typeof images;

/** Set to a path (e.g. '/images/brand/logo.png') once the original logo is in place. */
export const LOGO: { src: string; width: number; height: number } | null = null;
