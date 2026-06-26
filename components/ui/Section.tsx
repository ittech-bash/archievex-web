import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type SectionProps = {
  children: ReactNode;
  className?: string;
  id?: string;
  as?: 'section' | 'div';
};

export default function Section({ children, className, id, as: Component = 'section' }: SectionProps) {
  return (
    <Component id={id} className={cn('py-20 sm:py-24 lg:py-32', className)}>
      {children}
    </Component>
  );
}
