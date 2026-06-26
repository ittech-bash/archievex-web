import { forwardRef, type TextareaHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement>;

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(({ className, ...props }, ref) => {
  return (
    <textarea
      ref={ref}
      className={cn(
        'min-h-32 w-full rounded-2xl border border-[#F8FAFC]/10 bg-[#020617]/80 px-4 py-3 text-sm text-[#F8FAFC] outline-none transition-colors duration-300 placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/30',
        className,
      )}
      {...props}
    />
  );
});

Textarea.displayName = 'Textarea';

export default Textarea;
