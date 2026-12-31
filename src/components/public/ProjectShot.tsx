import Image from 'next/image';
import { cn } from '@/lib/utils';

interface ProjectShotProps {
  src: string | null;
  alt: string;
  sizes: string;
  eager?: boolean;
  className?: string;
}

export function ProjectShot({ src, alt, sizes, eager, className }: ProjectShotProps) {
  return (
    <div className={cn('shot', className)}>
      {src && (
        <Image
          src={src}
          alt={alt}
          fill
          loading={eager ? 'eager' : 'lazy'}
          fetchPriority={eager ? 'high' : undefined}
          sizes={sizes}
          className="object-cover object-top"
          unoptimized={src.startsWith('data:') || src.endsWith('.svg')}
        />
      )}
    </div>
  );
}
