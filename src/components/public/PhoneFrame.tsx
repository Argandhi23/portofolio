import { ImageLightbox } from '@/components/public/ImageLightbox';
import Image from 'next/image';

/** A plain bezel for tall app screenshots. */
export function PhoneFrame({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption?: string;
}) {
  return (
    <div
      data-phone-frame="true"
      className="mx-auto w-full max-w-[300px] rounded-[34px] bg-ink p-2"
    >
      <ImageLightbox src={src} alt={alt} caption={caption}>
        <div className="relative aspect-[9/19.5] overflow-hidden rounded-[27px]">
          <Image
            src={src}
            alt={alt}
            fill
            className="object-cover object-top"
            sizes="(min-width: 640px) 300px, 45vw"
            unoptimized={src.startsWith('data:') || src.endsWith('.svg')}
          />
        </div>
      </ImageLightbox>
    </div>
  );
}
