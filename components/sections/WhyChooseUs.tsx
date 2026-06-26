'use client';

import { motion } from 'framer-motion';
import {
  BadgeCheck,
  Building2,
  ChartNoAxesCombined,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import Container from '@/components/layout/Container';
import SectionHeading from '@/components/ui/SectionHeading';

const features = [
  {
    title: 'One Trusted Partner',
    description: 'Corporate, HR, Accounting, IT and Digital services under one roof.',
    icon: Building2,
  },
  {
    title: 'Business Automation',
    description: 'Reduce manual work with digital workflows and automation.',
    icon: Sparkles,
  },
  {
    title: 'Compliance Focus',
    description: 'Stay compliant with Singapore regulations and business requirements.',
    icon: BadgeCheck,
  },
  {
    title: 'Expert Team',
    description: 'Experienced professionals delivering practical business solutions.',
    icon: Users,
  },
  {
    title: 'Secure & Reliable',
    description: 'Enterprise-grade security, privacy and reliable support.',
    icon: ShieldCheck,
  },
  {
    title: 'Scalable Solutions',
    description: 'Solutions that grow together with your business.',
    icon: ChartNoAxesCombined,
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="bg-[#0F172A] py-20 sm:py-24 lg:py-32">
      <Container>
        <SectionHeading
          eyebrow="Why Choose ArchieVex"
          title="We combine business expertise with modern technology to help companies operate more efficiently and grow with confidence."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.article
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                whileHover={{ y: -6, scale: 1.01 }}
                className="group relative overflow-hidden rounded-3xl border border-[#F8FAFC]/10 bg-[#F8FAFC]/5 p-7 shadow-[0_0_60px_rgba(2,8,23,0.35)] backdrop-blur-xl transition-all duration-300 hover:border-[#2563EB]/30 hover:bg-gradient-to-br hover:from-[#2563EB]/10 hover:to-[#1E40AF]/10"
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(37,99,235,0.18),_transparent_35%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="relative">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#2563EB]/25 bg-[#2563EB]/10 text-[#2563EB] transition-transform duration-300 group-hover:scale-110 group-hover:text-[#1E40AF]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-6 text-xl font-semibold text-[#F8FAFC]">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[#94A3B8]">
                    {feature.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
