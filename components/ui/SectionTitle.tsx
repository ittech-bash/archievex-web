import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type SectionTitleProps = {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
  titleClassName?: string;
  descriptionClassName?: string;
  children?: ReactNode;
};

export default function SectionTitle({
  eyebrow,
  title,
  description,
  className,
  titleClassName,
  descriptionClassName,
  children,
}: SectionTitleProps) {
  return (
    <div className={cn('mx-auto max-w-3xl text-center lg:text-left', className)}>
      <div className="mb-6 inline-flex items-center rounded-full border border-[#2563EB]/20 bg-[#2563EB]/10 px-4 py-2 text-sm font-medium text-[#F8FAFC]">
        <span className="mr-2 h-2.5 w-2.5 rounded-full bg-[#2563EB]" />
        {eyebrow}
      </div>
      <h2
        className={cn(
          'text-3xl font-semibold tracking-tight text-[#F8FAFC] sm:text-4xl lg:text-5xl',
          titleClassName,
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            'mx-auto mt-4 max-w-2xl text-lg leading-8 text-[#94A3B8] lg:mx-0',
            descriptionClassName,
          )}
        >
          {description}
        </p>
      ) : null}
      {children}
    </div>
  );
}
