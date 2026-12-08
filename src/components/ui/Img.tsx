import Image from 'next/image';
import { images, type ImageKey } from '@/content/images';
import clsx from 'clsx';

export function Img({
  slot, alt, className, sizes = '100vw', priority, fill, imgClassName,
}: { slot: ImageKey; alt: string; className?: string; sizes?: string; priority?: boolean; fill?: boolean; imgClassName?: string }) {
  const im = images[slot];
  if (fill) {
    return (
      <div className={clsx('relative overflow-hidden', className)}>
        <Image src={im.src} alt={alt} fill sizes={sizes} priority={priority} className={clsx('object-cover', imgClassName)} />
      </div>
    );
  }
  return (
    <Image src={im.src} alt={alt} width={im.width} height={im.height} sizes={sizes} priority={priority}
      className={clsx('h-auto w-full object-cover', className, imgClassName)} />
  );
}
