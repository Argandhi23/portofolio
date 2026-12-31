import Image from 'next/image';
import { TechLogo } from '@/components/ui/TechLogos';
import { cn } from '@/lib/utils';

export function StackLogo({
  name,
  logoUrl,
  className,
}: {
  name: string;
  logoUrl?: string | null;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'relative inline-block shrink-0',
        className
      )}
    >
      {logoUrl ? (
        <Image
          src={logoUrl}
          alt=""
          fill
          className="object-contain"
          sizes="64px"
          unoptimized={logoUrl.startsWith('data:') || logoUrl.endsWith('.svg')}
        />
      ) : (
        <TechLogo name={name} monochrome className="h-full w-full" />
      )}
    </span>
  );
}
