'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import Container from '@/components/layout/Container';
import SectionHeading from '@/components/ui/SectionHeading';

const faqs = [
  {
    question: 'Do you support businesses in Singapore?',
    answer:
      'Yes. We work with Singapore-based businesses and provide support aligned with local compliance and operational needs.',
  },
  {
    question: 'Can you help with both operations and digital transformation?',
    answer:
      'Absolutely. We combine corporate services, finance, HR, IT, and strategy so businesses can modernize without juggling multiple vendors.',
  },
  {
    question: 'How quickly can we get started?',
    answer:
      'We typically begin with a consultation, then outline a practical roadmap and implementation plan tailored to your priorities.',
  },
  {
    question: 'Do you offer ongoing support after implementation?',
    answer:
      'Yes. We provide continued support, optimization, and advisory to help your systems and operations remain effective over time.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-[#020617] py-20 sm:py-24 lg:py-32">
      <Container>
        <SectionHeading
          eyebrow="Frequently Asked Questions"
          title="Clear answers for growing companies."
          description="Practical guidance for businesses looking to simplify operations and scale with confidence."
        />

        <div className="mx-auto mt-12 max-w-4xl space-y-3">
          {faqs.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div key={item.question} className="rounded-2xl border border-[#F8FAFC]/10 bg-[#F8FAFC]/5 backdrop-blur-xl">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between px-6 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="text-lg font-semibold text-[#F8FAFC]">{item.question}</span>
                  <ChevronDown className={`h-5 w-5 text-[#2563EB] transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 text-sm leading-7 text-[#94A3B8]">{item.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
