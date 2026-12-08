/**
 * SINGLE SOURCE OF TRUTH for business facts.
 * status:
 *  - 'owner-confirmed'  confirmed by the owner (date in note)
 *  - 'existing-site'    published on the previous sidrpowder.com landing page; not independently documented
 *  - 'unverified'       needs owner confirmation before being published as fact
 * Pages must only present 'owner-confirmed' facts as definitive. See docs/audit/business-facts.md.
 */
export type FactStatus = 'owner-confirmed' | 'existing-site' | 'unverified';

export interface Fact<T = string> {
  value: T;
  status: FactStatus;
  note?: string;
}

export const facts = {
  brandName: { value: 'Sidr Powder', status: 'existing-site' } as Fact,
  operator: {
    value: 'Moroccan Organica',
    status: 'unverified',
    note: 'Inferred: the previous site linked to moroccanorganica.com and used orders@moroccanorganica.com. Confirm legal entity name.',
  } as Fact,
  botanicalName: {
    value: 'Ziziphus lotus (L.) Lam.',
    status: 'owner-confirmed',
    note: 'Confirmed by owner on 2026-12-08. Also cited in literature as Zizyphus lotus (L.) Desf.',
  } as Fact,
  family: { value: 'Rhamnaceae', status: 'owner-confirmed' } as Fact,
  plantPart: { value: 'Leaves', status: 'existing-site', note: 'Previous site: "made from dried sidr leaves".' } as Fact,
  origin: { value: 'Morocco', status: 'owner-confirmed', note: 'Owner selected "Ziziphus lotus (Moroccan sedra)".' } as Fact,
  inci: {
    value: null as string | null,
    status: 'unverified',
    note: 'No CosIng entry for Ziziphus lotus leaf was found (Dec 2026). The existing Sidr entry, ZIZIPHUS SPINA-CHRISTI LEAF, is a different species and must NOT be used.',
  },
  privateLabelMoqPieces: { value: 50, status: 'owner-confirmed', note: 'Confirmed 2026-12-08.' } as Fact<number>,
  bulkMoq: { value: null as number | null, status: 'unverified', note: 'Show "Available on request".' },
  retailMoq: { value: null as number | null, status: 'unverified', note: 'Show "Available on request".' },
  packagingSizes: { value: null as string[] | null, status: 'unverified' },
  particleSize: { value: null as string | null, status: 'unverified' },
  shelfLife: { value: null as string | null, status: 'unverified' },
  organicCertification: { value: false, status: 'unverified', note: 'No certificate found. Do not claim "organic".' } as Fact<boolean>,
  noAdditives: { value: true, status: 'existing-site', note: 'Previous site claimed "0 chemical additives". Needs COA / spec sheet.' } as Fact<boolean>,
  documents: {
    value: ['COA', 'Technical data sheet', 'SDS', 'Certificate of origin'],
    status: 'unverified',
    note: 'Typical export documents; publish as "available on request" only after owner confirms which exist.',
  } as Fact<string[]>,
  phone: { value: '+212 648 273 228', status: 'existing-site' } as Fact,
  whatsapp: { value: '212648273228', status: 'existing-site' } as Fact,
  email: { value: 'orders@moroccanorganica.com', status: 'existing-site' } as Fact,
  address: {
    value: 'Industrial Zone, Morocco',
    status: 'unverified',
    note: 'Previous site: "Manufacturing Facility, Industrial Zone, Morocco". Needs full street address and city.',
  } as Fact,
  paymentMethods: {
    value: ['Bank transfer', 'Western Union', 'MoneyGram', 'Wise', 'Credit card'],
    status: 'existing-site',
    note: 'From payment logos on the previous site.',
  } as Fact<string[]>,
  shippingPartners: {
    value: ['DHL', 'FedEx', 'Aramex', 'TNT', 'EMS', 'Chronopost'],
    status: 'existing-site',
    note: 'From carrier logos on the previous site.',
  } as Fact<string[]>,
  social: {
    value: {
      instagram: 'https://www.instagram.com/moroccanorganic/',
      facebook: 'https://www.facebook.com/moroccanorganica/',
      tiktok: 'https://www.tiktok.com/@moroccanbeauty_shop',
    },
    status: 'existing-site',
  } as Fact<Record<string, string>>,
  sisterSite: { value: 'https://www.moroccanorganica.com/', status: 'existing-site' } as Fact,
} as const;

export const whatsappUrl = (text?: string) =>
  `https://wa.me/${facts.whatsapp.value}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
