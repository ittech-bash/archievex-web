import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type HeadingProps = {
  children: ReactNode;
  as?: 'h1' | 'h2' | 'h3' | 'h4';
  className?: string;
};

export default function Heading({ children, as: Component = 'h2', className }: HeadingProps) {
  return (
    <Component
      className={cn(
        'text-3xl font-semibold tracking-tight text-[#F8FAFC] sm:text-4xl lg:text-5xl',
        className,
      )}
    >
      {children}
    </Component>
  );
}
