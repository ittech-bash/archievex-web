'use client';

import { motion } from 'framer-motion';
import {
  Building2,
  Factory,
  GraduationCap,
  HeartPulse,
  MonitorSmartphone,
  Package,
  Sparkles,
  Store,
} from 'lucide-react';
import Container from '@/components/layout/Container';
import SectionHeading from '@/components/ui/SectionHeading';

const industries = [
  { title: 'Construction', icon: Building2 },
  { title: 'Engineering', icon: Factory },
  { title: 'Professional Services', icon: GraduationCap },
  { title: 'Retail', icon: Store },
  { title: 'Manufacturing', icon: Package },
  { title: 'Technology', icon: MonitorSmartphone },
  { title: 'Healthcare', icon: HeartPulse },
  { title: 'Hospitality', icon: Sparkles },
];

export default function Industries() {
  return (
    <section id="industries" className="bg-[#020617] py-20 sm:py-24 lg:py-32">
      <Container>
        <SectionHeading
          eyebrow="Industries We Support"
          title="Tailored support for businesses across every growth stage."
          description="Our team understands the operational realities of different industries and builds practical solutions around them."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((industry, index) => {
            const Icon = industry.icon;

            return (
              <motion.div
                key={industry.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.3, delay: index * 0.04 }}
                className="rounded-2xl border border-[#F8FAFC]/10 bg-[#F8FAFC]/5 p-6 text-center shadow-[0_0_40px_rgba(2,8,23,0.3)] backdrop-blur-xl"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-[#2563EB]/25 bg-[#2563EB]/10 text-[#2563EB]">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-[#F8FAFC]">{industry.title}</h3>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
