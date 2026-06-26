import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type CardProps = {
  children: ReactNode;
  className?: string;
};

export default function Card({ children, className }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-3xl border border-[#F8FAFC]/10 bg-[#F8FAFC]/5 shadow-[0_0_60px_rgba(2,8,23,0.35)] backdrop-blur-xl',
        className,
      )}
    >
      {children}
    </div>
  );
}
