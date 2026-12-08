import Link from 'next/link';
// Fallback for requests that never reach a locale (rare: the proxy routes everything to a locale).
export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body style={{ fontFamily: 'system-ui, sans-serif', background: '#F9FAF7', color: '#222820', display: 'grid', placeItems: 'center', minHeight: '100vh', margin: 0 }}>
        <main style={{ textAlign: 'center', padding: 24 }}>
          <p style={{ letterSpacing: '.16em', textTransform: 'uppercase', fontSize: 12, color: '#758B52', fontWeight: 600 }}>404</p>
          <h1 style={{ fontWeight: 300, fontSize: 40, margin: '12px 0' }}>Page not found</h1>
          <Link href="/" style={{ color: "#30452D", fontWeight: 600 }}>Return to Sidr Powder</Link>
        </main>
      </body>
    </html>
  );
}
