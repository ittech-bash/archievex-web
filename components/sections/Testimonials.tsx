'use client';

import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import Container from '@/components/layout/Container';
import SectionHeading from '@/components/ui/SectionHeading';

const testimonials = [
  {
    company: 'Northstar Logistics',
    name: 'Megan Tan',
    role: 'Operations Director',
    feedback:
      'Archievex helped us streamline compliance and automate core workflows without adding complexity to our team.',
  },
  {
    company: 'Apex Digital',
    name: 'Daniel Lim',
    role: 'Founder',
    feedback:
      'Their guidance felt strategic, practical, and highly responsive. We now operate with much more clarity and confidence.',
  },
  {
    company: 'Harbor Capital',
    name: 'Priya Shah',
    role: 'Finance Lead',
    feedback:
      'The combination of finance, HR, and digital support gave us a dependable partner at the exact moment we needed it.',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-[#0F172A] py-20 sm:py-24 lg:py-32">
      <Container>
        <SectionHeading
          eyebrow="Client Stories"
          title="Trusted by ambitious teams that value momentum and precision."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.article
              key={item.company}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: index * 0.06 }}
              className="rounded-3xl border border-[#F8FAFC]/10 bg-[#F8FAFC]/5 p-7 shadow-[0_0_50px_rgba(2,8,23,0.3)] backdrop-blur-xl"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#2563EB]/25 bg-[#2563EB]/10 text-[#2563EB]">
                <Quote className="h-6 w-6" />
              </div>
              <p className="mt-6 text-sm leading-7 text-[#94A3B8]">“{item.feedback}”</p>
              <div className="mt-8 border-t border-[#F8FAFC]/10 pt-5">
                <p className="font-semibold text-[#F8FAFC]">{item.name}</p>
                <p className="mt-1 text-sm text-[#94A3B8]">{item.role}</p>
                <p className="mt-2 text-sm font-medium text-[#2563EB]">{item.company}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
