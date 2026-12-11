import { cn } from '@/lib/utils';
import Image, { type StaticImageData } from 'next/image';

interface PageHeaderProps {
  title?: string;
  subtitle?: string;
  breadcrumbs?: { label: string; href: string }[];
  backgroundImage: string | StaticImageData;
  className?: string;
}

export function PageHeader({ title, subtitle, backgroundImage, className }: PageHeaderProps) {
  return (
    <section className={cn('relative h-[15vh] min-h-[150px] overflow-hidden', className)}>
      <Image src={backgroundImage} alt="" fill className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-deep-navy/90 via-deep-navy/85 to-near-black/95" />
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }}
      />
      {title && <h1 className="sr-only">{title}</h1>}
      {subtitle && <p className="sr-only">{subtitle}</p>}
    </section>
  );
}
