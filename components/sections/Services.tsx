'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  BriefcaseBusiness,
  Building2,
  ChartColumnIncreasing,
  Computer,
  Handshake,
  Users,
} from 'lucide-react';
import Container from '@/components/layout/Container';
import SectionHeading from '@/components/ui/SectionHeading';

const services = [
  {
    title: 'Corporate Services',
    description:
      'Company incorporation, company secretary, compliance, ACRA filing and business administration.',
    icon: BriefcaseBusiness,
  },
  {
    title: 'Accounting & Tax',
    description:
      'Bookkeeping, financial statements, GST, payroll, tax filing and advisory.',
    icon: ChartColumnIncreasing,
  },
  {
    title: 'HR & Recruitment',
    description:
      'Recruitment, work pass application, payroll, leave management and HR outsourcing.',
    icon: Users,
  },
  {
    title: 'IT & Software',
    description:
      'Custom software, websites, cloud solutions, automation and technical support.',
    icon: Computer,
  },
  {
    title: 'Business Consultancy',
    description:
      'Business strategy, process improvement, licensing and operational consulting.',
    icon: Handshake,
  },
  {
    title: 'Digital Agency',
    description:
      'Branding, SEO, social media, digital marketing and online growth.',
    icon: Building2,
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-[#020617] py-20 sm:py-24 lg:py-32">
      <Container>
        <SectionHeading
          eyebrow="Our Professional Services"
          title="Everything your business needs under one trusted digital partner."
          description="From compliance and finance to recruitment, technology, and growth strategy, we deliver the support businesses need to scale confidently."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ y: -8, scale: 1.02, rotate: -0.3 }}
                className="group relative overflow-hidden rounded-3xl border border-[#F8FAFC]/10 bg-[#F8FAFC]/5 p-7 shadow-[0_0_60px_rgba(2,8,23,0.35)] backdrop-blur-xl transition-all duration-300 hover:border-[#2563EB]/30 hover:bg-gradient-to-br hover:from-[#2563EB]/10 hover:to-[#1E40AF]/10"
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(37,99,235,0.2),_transparent_35%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="relative">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#2563EB]/25 bg-[#2563EB]/10 text-[#2563EB] transition-transform duration-300 group-hover:scale-110 group-hover:text-[#1E40AF]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-6 text-xl font-semibold text-[#F8FAFC]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[#94A3B8]">
                    {service.description}
                  </p>
                  <Link
                    href="/services"
                    className="mt-6 inline-flex items-center text-sm font-semibold text-[#2563EB] transition-colors duration-300 hover:text-[#1E40AF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 focus-visible:ring-offset-[#020617]"
                  >
                    Learn More
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
