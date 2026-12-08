import localFont from 'next/font/local';

export const manrope = localFont({
  src: [
    { path: '../fonts/manrope-latin-wght-normal.woff2', weight: '200 800', style: 'normal' },
    { path: '../fonts/manrope-latin-ext-wght-normal.woff2', weight: '200 800', style: 'normal' },
  ],
  variable: '--font-manrope',
  display: 'swap',
  fallback: ['system-ui', 'Segoe UI', 'Helvetica Neue', 'Arial', 'sans-serif'],
});

/** Arabic: served from /public/fonts (stable URLs) so only Arabic pages preload it — see [locale]/layout.tsx and globals.css. */
export const ARABIC_PRELOAD = ['/fonts/plex-arabic-300.woff2', '/fonts/plex-arabic-400.woff2'];
