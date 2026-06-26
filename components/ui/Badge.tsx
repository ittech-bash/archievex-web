import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type BadgeProps = {
  children: ReactNode;
  className?: string;
};

export default function Badge({ children, className }: BadgeProps) {
  return (
    <div
      className={cn(
        'inline-flex items-center rounded-full border border-[#2563EB]/20 bg-[#2563EB]/10 px-4 py-2 text-sm font-medium text-[#F8FAFC]',
        className,
      )}
    >
      {children}
    </div>
  );
}
