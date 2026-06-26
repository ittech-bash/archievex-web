import { forwardRef, type InputHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

type InputProps = InputHTMLAttributes<HTMLInputElement>;

const Input = forwardRef<HTMLInputElement, InputProps>(({ className, ...props }, ref) => {
  return (
    <input
      ref={ref}
      className={cn(
        'w-full rounded-2xl border border-[#F8FAFC]/10 bg-[#020617]/80 px-4 py-3 text-sm text-[#F8FAFC] outline-none transition-colors duration-300 placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/30',
        className,
      )}
      {...props}
    />
  );
});

Input.displayName = 'Input';

export default Input;
