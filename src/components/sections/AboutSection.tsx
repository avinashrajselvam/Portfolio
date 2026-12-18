'use client';

import { motion } from 'framer-motion';
import { Building2, GraduationCap, Compass, MapPin } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import { PROFILE } from '@/data/portfolio';
import { assetPath } from '@/lib/assets';

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-platinum/[0.06] bg-obsidian py-24 sm:py-32"
    >
      {/* Subtle Midnight Navy atmospheric gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 18% 40%, rgba(23,40,60,0.42), transparent 55%), radial-gradient(circle at 86% 72%, rgba(214,183,121,0.08), transparent 48%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="02"
          eyebrow="About · The Mind Behind The Systems"
          title="The Architect of"
          accentWord="Intelligent Systems."
          description="Connecting disciplined AI engineering, founder-led business execution, and practical technology education."
        />

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Authentic Editorial Portrait Crop */}
          <motion.div
            initial={{ opacity: 0, x: -26 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="sovereign-glass-gold bracket-gold relative p-3">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-midnight">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={assetPath(PROFILE.portraitPath)}
                  alt="Editorial portrait of Avinashraj Selvam"
                  className="h-full w-full object-cover object-[50%_10%]"
                  loading="lazy"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent"
                />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between border-t border-platinum/20 pt-3">
                  <div>
                    <div className="font-mono text-[9px] uppercase tracking-[0.24em] text-gold">
                      Founder & AI Engineer
                    </div>
                    <div className="mt-0.5 font-display text-base font-medium text-ice">
                      {PROFILE.fullName}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 font-mono text-[10px] text-platinum/80">
                    <MapPin className="h-3 w-3 text-gold" />
                    <span>Kanchipuram</span>
                  </div>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2 border-t border-platinum/10 pt-3 font-mono text-[10px] uppercase tracking-[0.18em]">
                <div className="text-platinum/60">
                  Discipline
                  <div className="mt-0.5 text-ice">AI & Data Science</div>
                </div>
                <div className="text-right text-platinum/60">
                  Cohort
                  <div className="mt-0.5 text-gold">B.Tech · 2023–2027</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Editorial Narrative & Pillars */}
          <motion.div
            initial={{ opacity: 0, x: 26 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-8 lg:col-span-7"
          >
            <div className="space-y-5 text-base leading-[1.82] text-platinum/80 sm:text-[1.06rem]">
              <p>
                <span className="font-medium text-ice">Avinashraj Selvam</span> is an
                Artificial Intelligence &amp; Data Science professional and technology
                founder operating at the intersection of{' '}
                <span className="text-gold">engineering, business strategy, and education</span>.
              </p>
              <p>
                Rather than treating artificial intelligence as an abstract concept,
                his work focuses on designing structured, usable intelligent systems —
                combining LLM workflows, automation pipelines, Python engineering, and
                thoughtful product interfaces that align with real operational needs.
              </p>
            </div>

            {/* Founder Dual Mandate */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sovereign-glass group p-6 transition-colors duration-300 hover:border-gold/45">
                <div className="mb-4 flex h-10 w-10 items-center justify-center border border-gold/40 bg-gold/[0.08] text-gold">
                  <Building2 className="h-4 w-4" />
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-gold">
                  Founder
                </div>
                <h3 className="mt-1 font-display text-lg font-medium text-ice">
                  Zentavix Private Limited
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-platinum/70">
                  Focused on AI-powered technology solutions, intelligent agents, LLM
                  applications, automation workflows, and digital transformation.
                </p>
              </div>

              <div className="sovereign-glass group p-6 transition-colors duration-300 hover:border-electric/45">
                <div className="mb-4 flex h-10 w-10 items-center justify-center border border-electric/40 bg-electric/[0.08] text-electric">
                  <GraduationCap className="h-4 w-4" />
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-electric">
                  Co-Founder
                </div>
                <h3 className="mt-1 font-display text-lg font-medium text-ice">
                  Tech Spark Academy
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-platinum/70">
                  Dedicated to practical technology education, AI programs, student
                  mentoring, and industry-oriented learning pathways.
                </p>
              </div>
            </div>

            {/* Philosophy Strip */}
            <div className="border-l-2 border-gold/70 bg-midnight/45 px-6 py-5">
              <div className="mb-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-gold">
                <Compass className="h-3.5 w-3.5" />
                <span>Operating Philosophy</span>
              </div>
              <p className="font-serif text-xl italic leading-relaxed text-ice/95 sm:text-2xl">
                &ldquo;Clarity in architecture creates leverage in business — and
                accessible education multiplies the builders who shape what comes
                next.&rdquo;
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
