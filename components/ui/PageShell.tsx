import type { ReactNode } from 'react';
import Container from '@/components/layout/Container';

type PageShellProps = {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
};

export default function PageShell({ eyebrow, title, description, children }: PageShellProps) {
  return (
    <main className="flex-1 bg-[#020617] py-24 sm:py-28 lg:py-32">
      <Container className="max-w-4xl">
        <div className="rounded-[2rem] border border-[#F8FAFC]/10 bg-[#0F172A]/80 p-8 shadow-[0_0_80px_rgba(37,99,235,0.12)] backdrop-blur-xl sm:p-10 lg:p-12">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#2563EB]">
            {eyebrow}
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-[#F8FAFC] sm:text-5xl">
            {title}
          </h1>
          <p className="mt-6 text-lg leading-8 text-[#94A3B8]">{description}</p>
          {children}
        </div>
      </Container>
    </main>
  );
}
