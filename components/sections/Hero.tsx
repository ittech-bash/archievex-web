'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Container from '@/components/layout/Container';

const trustBadges = ['24/7 Support', 'Secure by Design', 'Trusted by Growth Teams'];

export default function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(37,99,235,0.16),_transparent_35%),linear-gradient(135deg,_#020617_0%,_#0F172A_55%,_#0F172A_100%)] py-20 sm:py-24 lg:py-32">
      <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0.04)_0%,rgba(255,255,255,0)_50%,rgba(255,255,255,0.03)_100%)]" />
      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="max-w-2xl"
          >
            <div className="mb-6 inline-flex items-center rounded-full border border-[#2563EB]/30 bg-[#2563EB]/10 px-4 py-2 text-sm font-medium text-[#F8FAFC] backdrop-blur">
              <span className="mr-2 h-2.5 w-2.5 rounded-full bg-[#2563EB]" />
              ArchieVex • Trusted Digital Business Assistant
            </div>

            <h1 className="text-4xl font-semibold tracking-tight text-[#F8FAFC] sm:text-5xl lg:text-6xl">
              Empowering Businesses Through Smart Digital Solutions
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-[#94A3B8] sm:text-xl">
              Corporate Services, Accounting, HR, IT, Digital Transformation and
              Business Consultancy—all in one trusted partner.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full bg-[#2563EB] px-6 py-3.5 text-sm font-semibold text-[#F8FAFC] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1E40AF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 focus-visible:ring-offset-[#020617]"
              >
                Get Started
              </Link>
              <Link
                href="#services"
                className="inline-flex items-center justify-center rounded-full border border-[#F8FAFC]/15 bg-[#F8FAFC]/5 px-6 py-3.5 text-sm font-semibold text-[#F8FAFC] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#2563EB]/50 hover:bg-[#2563EB]/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 focus-visible:ring-offset-[#020617]"
              >
                Explore Services
              </Link>
            </div>

            <ul className="mt-8 flex flex-wrap gap-3" aria-label="Trust indicators">
              {trustBadges.map((badge) => (
                <li
                  key={badge}
                  className="rounded-full border border-[#F8FAFC]/10 bg-[#F8FAFC]/5 px-4 py-2 text-sm font-medium text-[#94A3B8]"
                >
                  {badge}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
            className="mx-auto w-full max-w-xl"
            aria-hidden="true"
          >
            <div className="relative aspect-[4/3] rounded-[2rem] border border-[#F8FAFC]/10 bg-[#0F172A]/70 p-6 shadow-[0_0_80px_rgba(37,99,235,0.15)] backdrop-blur-xl sm:p-8">
              <div className="absolute inset-0 rounded-[2rem] bg-[radial-gradient(circle_at_top_right,_rgba(37,99,235,0.24),_transparent_30%),radial-gradient(circle_at_bottom_left,_rgba(30,64,175,0.25),_transparent_35%)]" />
              <div className="relative h-full w-full rounded-[1.5rem] border border-[#F8FAFC]/10 bg-[#020617]/80 p-5 sm:p-7">
                <div className="flex items-center justify-between">
                  <div className="flex gap-2">
                    <span className="h-3 w-3 rounded-full bg-rose-400" />
                    <span className="h-3 w-3 rounded-full bg-amber-400" />
                    <span className="h-3 w-3 rounded-full bg-emerald-400" />
                  </div>
                  <span className="text-sm font-medium text-[#94A3B8]">Smart Ops</span>
                </div>

                <div className="mt-8 grid gap-4 sm:grid-cols-[1.2fr_0.8fr]">
                  <div className="rounded-2xl border border-[#2563EB]/20 bg-[#2563EB]/10 p-4">
                    <div className="flex items-end justify-between">
                      <div>
                        <p className="text-sm text-[#F8FAFC]">Revenue</p>
                        <p className="mt-2 text-3xl font-semibold text-[#F8FAFC]">+28%</p>
                      </div>
                      <div className="h-14 w-14 rounded-full border border-[#2563EB]/40 bg-[#2563EB]/20" />
                    </div>
                    <div className="mt-4 h-2 rounded-full bg-slate-800">
                      <div className="h-2 w-3/4 rounded-full bg-gradient-to-r from-[#2563EB] to-[#1E40AF]" />
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[#F8FAFC]/10 bg-[#F8FAFC]/5 p-4">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="text-sm text-[#94A3B8]">Automation</span>
                      <span className="text-sm font-semibold text-[#F8FAFC]">92%</span>
                    </div>
                    <div className="space-y-2">
                      <div className="h-2 rounded-full bg-slate-800">
                        <div className="h-2 w-4/5 rounded-full bg-gradient-to-r from-[#1E40AF] to-[#2563EB]" />
                      </div>
                      <div className="h-2 rounded-full bg-slate-800">
                        <div className="h-2 w-2/3 rounded-full bg-gradient-to-r from-[#1E40AF] to-[#2563EB]" />
                      </div>
                      <div className="h-2 rounded-full bg-slate-800">
                        <div className="h-2 w-1/2 rounded-full bg-gradient-to-r from-[#94A3B8] to-[#F8FAFC]" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 rounded-[1.25rem] border border-[#F8FAFC]/10 bg-gradient-to-br from-[#0F172A]/80 to-[#020617]/80 p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-[#94A3B8]">Operations Center</p>
                      <p className="text-lg font-semibold text-[#F8FAFC]">Unified Business Intelligence</p>
                    </div>
                    <div className="flex gap-2">
                      <div className="h-10 w-10 rounded-2xl border border-[#2563EB]/30 bg-[#2563EB]/10" />
                      <div className="h-10 w-10 rounded-2xl border border-[#1E40AF]/30 bg-[#1E40AF]/10" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
