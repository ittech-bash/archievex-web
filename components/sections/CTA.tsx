'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Container from '@/components/layout/Container';

export default function CTA() {
  return (
    <section id="contact" className="bg-[#0F172A] py-20 sm:py-24 lg:py-32">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          className="overflow-hidden rounded-[2rem] border border-[#2563EB]/20 bg-[radial-gradient(circle_at_top_left,_rgba(37,99,235,0.18),_transparent_30%),linear-gradient(135deg,_rgba(37,99,235,0.16),_rgba(2,6,23,0.95))] p-8 shadow-[0_0_80px_rgba(37,99,235,0.16)] sm:p-10 lg:p-12"
        >
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="mb-6 inline-flex items-center rounded-full border border-[#F8FAFC]/10 bg-[#F8FAFC]/5 px-4 py-2 text-sm font-medium text-[#F8FAFC]">
                <span className="mr-2 h-2.5 w-2.5 rounded-full bg-[#2563EB]" />
                Ready to transform your business?
              </div>
              <h2 className="text-3xl font-semibold tracking-tight text-[#F8FAFC] sm:text-4xl lg:text-5xl">
                Let’s build a smarter operating model for your next stage of growth.
              </h2>
              <p className="mt-4 text-lg leading-8 text-[#94A3B8]">
                Book a consultation and discover how ArchieVex can help you simplify operations, strengthen compliance, and scale with confidence.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full bg-[#2563EB] px-6 py-3.5 text-sm font-semibold text-[#F8FAFC] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1E40AF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 focus-visible:ring-offset-[#020617]"
              >
                Book Consultation
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full border border-[#F8FAFC]/15 bg-[#F8FAFC]/5 px-6 py-3.5 text-sm font-semibold text-[#F8FAFC] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#2563EB]/50 hover:bg-[#2563EB]/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 focus-visible:ring-offset-[#020617]"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
