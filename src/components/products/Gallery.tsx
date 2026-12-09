'use client';
import { useState } from 'react';
import Image from 'next/image';
import { images, type ImageKey } from '@/content/images';
import clsx from 'clsx';

export function Gallery({ slots, alts, label }: { slots: ImageKey[]; alts: string[]; label: string }) {
  const [i, setI] = useState(0);
  const cur = images[slots[i]];
  return (
    <div>
      <div className="overflow-hidden rounded-[2rem] bg-sage">
        <Image key={cur.src} src={cur.src} alt={alts[i]} width={cur.width} height={cur.height} priority={i === 0}
          sizes="(min-width:1024px) 50vw, 100vw" className="aspect-square h-auto w-full object-cover" />
      </div>
      <ul className="mt-4 grid grid-cols-4 gap-3" aria-label={label}>
        {slots.map((s, n) => (
          <li key={s}>
            <button type="button" onClick={() => setI(n)} aria-label={alts[n]} aria-pressed={n === i}
              className={clsx('block w-full overflow-hidden rounded-2xl border-2 transition-colors', n === i ? 'border-brand-deep' : 'border-transparent hover:border-line-strong')}>
              <Image src={images[s].src} alt={alts[n]} width={240} height={240} sizes="120px" className="aspect-square w-full object-cover" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
