'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  ArrowRight,
  BarChart3,
  BriefcaseBusiness,
  CalendarClock,
  FileText,
  ShieldCheck,
  Users,
} from 'lucide-react';
import Container from '@/components/layout/Container';

const modules = [
  { label: 'HR', icon: Users },
  { label: 'Payroll', icon: FileText },
  { label: 'Attendance', icon: CalendarClock },
  { label: 'Recruitment', icon: BriefcaseBusiness },
  { label: 'CRM', icon: BarChart3 },
  { label: 'Client Portal', icon: ShieldCheck },
];

export default function BusinessPlatform() {
  return (
    <section id="business-platform" className="bg-[#020617] py-20 sm:py-24 lg:py-32">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="max-w-2xl"
          >
            <div className="mb-6 inline-flex items-center rounded-full border border-[#2563EB]/20 bg-[#2563EB]/10 px-4 py-2 text-sm font-medium text-[#F8FAFC]">
              <span className="mr-2 h-2.5 w-2.5 rounded-full bg-[#2563EB]" />
              Business Platform
            </div>

            <h2 className="text-3xl font-semibold tracking-tight text-[#F8FAFC] sm:text-4xl lg:text-5xl">
              One platform that connects operations, people, and growth.
            </h2>

            <p className="mt-5 text-lg leading-8 text-[#94A3B8]">
              Simplify HR, payroll, recruitment, attendance, and client workflows with a secure digital operating system built for modern businesses.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {modules.map((module) => {
                const Icon = module.icon;

                return (
                  <div
                    key={module.label}
                    className="flex items-center gap-3 rounded-2xl border border-[#F8FAFC]/10 bg-[#F8FAFC]/5 px-4 py-3 text-sm font-medium text-[#F8FAFC]"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#2563EB]/25 bg-[#2563EB]/10 text-[#2563EB]">
                      <Icon className="h-4 w-4" />
                    </span>
                    {module.label}
                  </div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="relative"
          >
            <div className="absolute inset-0 rounded-[2rem] bg-[radial-gradient(circle_at_top_left,_rgba(37,99,235,0.26),_transparent_35%)]" />
            <div className="relative overflow-hidden rounded-[2rem] border border-[#F8FAFC]/10 bg-[#0F172A]/80 p-5 shadow-[0_0_80px_rgba(37,99,235,0.14)] backdrop-blur-xl sm:p-7">
              <div className="flex items-center justify-between rounded-2xl border border-[#F8FAFC]/10 bg-[#020617]/80 px-4 py-3">
                <div>
                  <p className="text-sm text-[#94A3B8]">Operations Dashboard</p>
                  <p className="text-base font-semibold text-[#F8FAFC]">Live business overview</p>
                </div>
                <div className="rounded-full bg-[#2563EB]/10 px-3 py-1 text-sm font-medium text-[#2563EB]">
                  24/7 Active
                </div>
              </div>

              <div className="mt-5 grid gap-4 lg:grid-cols-[1fr_0.9fr]">
                <div className="rounded-2xl border border-[#2563EB]/20 bg-[#2563EB]/10 p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-[#F8FAFC]">Revenue</p>
                      <p className="mt-2 text-3xl font-semibold text-[#F8FAFC]">+32%</p>
                    </div>
                    <div className="h-12 w-12 rounded-2xl bg-[#2563EB]/20" />
                  </div>
                  <div className="mt-4 h-2 rounded-full bg-[#020617]/60">
                    <div className="h-2 w-4/5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#1E40AF]" />
                  </div>
                </div>

                <div className="space-y-3 rounded-2xl border border-[#F8FAFC]/10 bg-[#F8FAFC]/5 p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[#94A3B8]">Task automation</span>
                    <span className="font-semibold text-[#F8FAFC]">87%</span>
                  </div>
                  <div className="h-2 rounded-full bg-[#020617]/60">
                    <div className="h-2 w-4/5 rounded-full bg-gradient-to-r from-[#1E40AF] to-[#2563EB]" />
                  </div>
                  <div className="flex items-center justify-between pt-2">
                    <span className="text-sm text-[#94A3B8]">Document flow</span>
                    <span className="font-semibold text-[#F8FAFC]">98%</span>
                  </div>
                  <div className="h-2 rounded-full bg-[#020617]/60">
                    <div className="h-2 w-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#1E40AF]" />
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between rounded-2xl border border-[#F8FAFC]/10 bg-[#020617]/70 px-4 py-4">
                <div>
                  <p className="text-sm text-[#94A3B8]">Integrated workflows</p>
                  <p className="text-lg font-semibold text-[#F8FAFC]">One source of truth</p>
                </div>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-4 py-2 text-sm font-semibold text-[#F8FAFC] transition-colors duration-300 hover:bg-[#1E40AF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 focus-visible:ring-offset-[#020617]"
                >
                  Learn more <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
