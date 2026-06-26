'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Compass, MessageSquareText, Rocket, ShieldCheck } from 'lucide-react';
import Container from '@/components/layout/Container';
import SectionHeading from '@/components/ui/SectionHeading';

const steps = [
  {
    title: 'Consultation',
    description: 'We understand your goals, challenges, and the systems that matter most.',
    icon: MessageSquareText,
  },
  {
    title: 'Planning',
    description: 'We map the right services, workflows, and delivery roadmap for your business.',
    icon: Compass,
  },
  {
    title: 'Implementation',
    description: 'We deploy solutions with precision, clarity, and minimal disruption.',
    icon: Rocket,
  },
  {
    title: 'Support',
    description: 'We stay involved with proactive support, optimization, and continuous guidance.',
    icon: ShieldCheck,
  },
];

export default function HowWeWork() {
  return (
    <section className="bg-[#0F172A] py-20 sm:py-24 lg:py-32">
      <Container>
        <SectionHeading
          eyebrow="How We Work"
          title="A structured process for reliable delivery and long-term partnerships."
          description="We combine strategic guidance with practical execution so every engagement is clear, measurable, and efficient."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.article
                key={step.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                className="relative rounded-3xl border border-[#F8FAFC]/10 bg-[#F8FAFC]/5 p-7 shadow-[0_0_50px_rgba(2,8,23,0.3)] backdrop-blur-xl"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#2563EB]/25 bg-[#2563EB]/10 text-[#2563EB]">
                  <Icon className="h-6 w-6" />
                </div>
                <div className="mt-6 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#94A3B8]">
                  <span>Step {index + 1}</span>
                  <ArrowRight className="h-4 w-4" />
                </div>
                <h3 className="mt-4 text-xl font-semibold text-[#F8FAFC]">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#94A3B8]">{step.description}</p>
              </motion.article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
