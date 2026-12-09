import Image from 'next/image';
import { LOGO } from '@/content/images';
import clsx from 'clsx';

/** Uses the original logo once LOGO is set in content/images.ts; until then a typographic wordmark. */
export function Logo({ className, light }: { className?: string; light?: boolean }) {
  if (LOGO) {
    return <Image src={LOGO.src} alt="Sidr Powder" width={LOGO.width} height={LOGO.height} className={clsx('h-12 w-auto md:h-14', className)} priority />;
  }
  return (
    <span className={clsx('inline-flex items-center gap-2.5', light ? 'text-white' : 'text-brand-ink', className)} dir="ltr">
      <svg width="26" height="26" viewBox="0 0 32 32" aria-hidden="true" className="shrink-0">
        <path d="M16 3C9 8 6.5 14.5 8.6 21.4 10.3 26.9 16 29 16 29s5.7-2.1 7.4-7.6C25.5 14.5 23 8 16 3Z" fill="currentColor" opacity=".16" />
        <path d="M16 3C9 8 6.5 14.5 8.6 21.4 10.3 26.9 16 29 16 29s5.7-2.1 7.4-7.6C25.5 14.5 23 8 16 3Z" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="M16 8v21M16 15l-4-3.2M16 20l4.5-3.6M16 24.5l-3.6-2.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" fill="none" />
      </svg>
      <span className="text-[1.0625rem] leading-none tracking-[-0.01em]">
        <span className="font-light">Sidr</span><span className="font-bold">Powder</span>
      </span>
    </span>
  );
}
