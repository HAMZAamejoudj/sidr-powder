import { facts } from './business-facts';
import type { ImageKey } from './images';

/**
 * The company sells ONE genuine product: Sidr leaf powder (Ziziphus lotus).
 * Bulk, retail-ready and private-label are supply FORMATS of that product, not separate products,
 * so they are variations on one page (no duplicate SEO pages).
 */
export interface SupplyFormat {
  id: 'bulk' | 'retail' | 'privateLabel';
  unit: 'kg' | 'pieces';
  moq: number | null; // null => "Available on request"
}

export const product = {
  slug: 'sidr-leaf-powder',
  sku: 'SIDR-ZL-LP',
  botanicalName: facts.botanicalName.value,
  family: facts.family.value,
  origin: facts.origin.value,
  plantPart: facts.plantPart.value,
  inci: facts.inci.value,
  gallery: ['product', 'productTexture', 'leaves', 'bulk'] as ImageKey[],
  formats: [
    { id: 'bulk', unit: 'kg', moq: facts.bulkMoq.value },
    { id: 'retail', unit: 'pieces', moq: facts.retailMoq.value },
    { id: 'privateLabel', unit: 'pieces', moq: facts.privateLabelMoqPieces.value },
  ] as SupplyFormat[],
};

export const productSlugs = [product.slug];
