'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Wrench, ShieldCheck } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import { ADDITIONAL_PRACTICE, EXPERIENCE_AREAS, type ExperienceArea } from '@/data/portfolio';

const CATEGORIES: Array<'All' | ExperienceArea['category']> = [
  'All',
  'Vision & Industry',
  'Optimization & Ops',
  'Language & Talent',
  'Spatial & Mobility',
];

export default function ExperienceSection() {
  const [activeCategory, setActiveCategory] = useState<'All' | ExperienceArea['category']>('All');

  const visible =
    activeCategory === 'All'
      ? EXPERIENCE_AREAS
      : EXPERIENCE_AREAS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="experience"
      className="relative overflow-hidden border-t border-platinum/[0.06] bg-obsidian py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 45% at 85% 20%, rgba(78,157,255,0.08), transparent 65%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="04"
          eyebrow="Experience · Real-World AI Engineering"
          title="Applied AI"
          accentWord="Internship Portfolio."
          description="Documented project experience completed during the AI Internship at Here and Now AI (July 2025 – August 2025)."
        />

        {/* Enterprise Header Banner */}
        <div className="sovereign-glass mb-10 flex flex-col justify-between gap-6 p-6 sm:p-8 lg:flex-row lg:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="border border-electric/45 bg-electric/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-electric">
                AI Intern
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-platinum/65">
                July 2025 – August 2025
              </span>
            </div>
            <h3 className="mt-3 font-display text-2xl font-medium tracking-[0.02em] text-ice sm:text-3xl">
              HERE AND NOW AI
            </h3>
          </div>

          <div className="flex max-w-md items-start gap-3 border-l border-gold/40 pl-4 text-xs leading-relaxed text-platinum/70">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
            <span>
              The domains below represent documented internship project experiences
              and applied AI explorations — not claims of independently deployed
              enterprise products.
            </span>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mb-8 flex flex-wrap items-center gap-2">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`border px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] transition-all duration-300 ${
                  isActive
                    ? 'border-gold bg-gold text-obsidian font-semibold'
                    : 'border-platinum/15 bg-midnight/45 text-platinum/75 hover:border-gold/50 hover:text-ice'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Documented AI Engineering Areas Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((area, idx) => (
            <motion.article
              key={area.id}
              layout
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: Math.min(idx * 0.04, 0.24) }}
              className="sovereign-glass group relative flex h-full flex-col justify-between p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold/40"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-[0.24em] text-gold">
                    {area.code}
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-platinum/50">
                    {area.category}
                  </span>
                </div>

                <h4 className="mt-4 font-display text-lg font-medium leading-snug text-ice transition-colors group-hover:text-gold-light">
                  {area.title}
                </h4>

                <p className="mt-3 text-sm leading-relaxed text-platinum/72">
                  {area.summary}
                </p>
              </div>

              <div className="mt-6 border-t border-platinum/[0.08] pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {area.focus.map((tag) => (
                    <span
                      key={tag}
                      className="bg-midnight/85 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-platinum/75"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-3 flex items-center gap-1.5 font-mono text-[9px] text-platinum/45">
                  <Cpu className="h-3 w-3 text-gold/70" />
                  <span>{area.roleNote}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Additional Technical Practice Strip */}
        <div className="mt-14 border border-platinum/10 bg-[#0A0F18]/90 p-6 sm:p-8">
          <div className="mb-6 flex items-center gap-3">
            <Wrench className="h-4 w-4 text-gold" />
            <h3 className="font-mono text-xs uppercase tracking-[0.26em] text-gold">
              Additional Engineering &amp; Tooling Experience
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ADDITIONAL_PRACTICE.map((item) => (
              <div
                key={item.title}
                className="border-l border-platinum/15 pl-4 transition-colors hover:border-gold/60"
              >
                <div className="font-display text-sm font-medium text-ice">
                  {item.title}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-platinum/65">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
