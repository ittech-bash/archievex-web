import { cva, type VariantProps } from 'class-variance-authority';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-full font-semibold transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 focus-visible:ring-offset-[#020617]',
  {
    variants: {
      variant: {
        primary:
          'bg-[#2563EB] text-[#F8FAFC] hover:-translate-y-0.5 hover:bg-[#1E40AF]',
        secondary:
          'border border-[#F8FAFC]/15 bg-[#F8FAFC]/5 text-[#F8FAFC] hover:-translate-y-0.5 hover:border-[#2563EB]/50 hover:bg-[#2563EB]/10',
        ghost: 'text-[#2563EB] hover:text-[#1E40AF]',
      },
      size: {
        sm: 'px-4 py-2 text-sm',
        md: 'px-6 py-3.5 text-sm',
        lg: 'px-7 py-4 text-base',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
);

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & {
    children: ReactNode;
  };

export default function Button({ className, variant, size, children, ...props }: ButtonProps) {
  return (
    <button className={cn(buttonVariants({ variant, size }), className)} {...props}>
      {children}
    </button>
  );
}
