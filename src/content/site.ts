export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://sidrpowder.com').replace(/\/$/, '');
export const ALLOW_INDEXING = process.env.NEXT_PUBLIC_ALLOW_INDEXING === 'true';
export const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || '89f8e518-39da-420e-b01d-d96886a17a98';
/** Date the site content was last reviewed (used for dateModified on static pages). */
export const CONTENT_REVIEWED = '2026-12-08';
