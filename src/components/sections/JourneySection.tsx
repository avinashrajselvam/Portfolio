'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronRight } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import { TIMELINE_MILESTONES } from '@/data/portfolio';

gsap.registerPlugin(ScrollTrigger);

export default function JourneySection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const spineRef = useRef<HTMLDivElement>(null);
  const [expandedId, setExpandedId] = useState<string>(TIMELINE_MILESTONES[2].id);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !containerRef.current || !spineRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        spineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 72%',
            end: 'bottom 68%',
            scrub: 0.6,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="journey"
      className="relative overflow-hidden border-t border-platinum/[0.06] bg-gradient-to-b from-obsidian via-[#090F18] to-obsidian py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="architectural-grid pointer-events-none absolute inset-0 opacity-30"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="03"
          eyebrow="Career Journey · The Evolution"
          title="Architectural"
          accentWord="Timeline."
          description="A verified progression from foundational internship exposure to applied AI engineering and venture leadership."
        />

        <div ref={containerRef} className="relative mx-auto max-w-5xl">
          {/* Static structural spine */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-[19px] top-0 w-px bg-platinum/12 md:left-1/2 md:-translate-x-1/2"
          />
          {/* Scroll-animated brushed-gold spine */}
          <div
            ref={spineRef}
            aria-hidden="true"
            className="absolute bottom-0 left-[19px] top-0 w-[1.5px] origin-top bg-gradient-to-b from-platinum via-electric to-gold md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-10 md:space-y-14">
            {TIMELINE_MILESTONES.map((milestone, idx) => {
              const isLeft = idx % 2 === 0;
              const isExpanded = expandedId === milestone.id;
              const accentText =
                milestone.accent === 'gold'
                  ? 'text-gold'
                  : milestone.accent === 'blue'
                  ? 'text-electric'
                  : 'text-platinum';
              const accentBorder =
                milestone.accent === 'gold'
                  ? 'border-gold/50'
                  : milestone.accent === 'blue'
                  ? 'border-electric/50'
                  : 'border-platinum/35';
              const nodeBg =
                milestone.accent === 'gold'
                  ? 'bg-gold shadow-[0_0_24px_rgba(214,183,121,0.55)]'
                  : milestone.accent === 'blue'
                  ? 'bg-electric shadow-[0_0_24px_rgba(78,157,255,0.45)]'
                  : 'bg-platinum shadow-[0_0_16px_rgba(220,227,236,0.35)]';

              return (
                <motion.div
                  key={milestone.id}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.65, delay: idx * 0.06 }}
                  className="relative grid grid-cols-1 items-start md:grid-cols-2"
                >
                  {/* Animated Metallic Diamond Node */}
                  <button
                    type="button"
                    onClick={() => setExpandedId(milestone.id)}
                    aria-label={`Select milestone ${milestone.organization}`}
                    className={`absolute left-[19px] top-6 z-20 flex h-5 w-5 -translate-x-1/2 items-center justify-center border border-obsidian bg-midnight transition-transform duration-300 md:left-1/2 ${
                      isExpanded ? 'rotate-45 scale-125' : 'rotate-45 hover:scale-110'
                    }`}
                  >
                    <span className={`h-2 w-2 ${nodeBg}`} />
                  </button>

                  {/* Content Column */}
                  <div
                    className={`pl-12 md:pl-0 ${
                      isLeft
                        ? 'md:col-start-1 md:pr-12 md:text-right'
                        : 'md:col-start-2 md:pl-12 md:text-left'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedId(isExpanded ? '' : milestone.id)
                      }
                      aria-expanded={isExpanded}
                      className={`sovereign-glass group relative w-full p-6 text-left transition-all duration-300 ${
                        isExpanded ? accentBorder : 'hover:border-platinum/25'
                      } ${isLeft ? 'md:text-right' : 'md:text-left'}`}
                    >
                      <div
                        className={`flex items-center gap-3 ${
                          isLeft ? 'md:flex-row-reverse' : ''
                        }`}
                      >
                        <span className={`font-display text-2xl font-medium ${accentText}`}>
                          {milestone.year}
                        </span>
                        <span className="h-px flex-1 bg-platinum/12" />
                        <span className="border border-platinum/15 bg-obsidian/55 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.2em] text-platinum/70">
                          {milestone.status}
                        </span>
                      </div>

                      <div className="mt-4 font-mono text-[10px] uppercase tracking-[0.24em] text-platinum/60">
                        {milestone.period}
                      </div>

                      <h3 className="mt-1.5 font-display text-xl font-medium tracking-[0.02em] text-ice sm:text-2xl">
                        {milestone.organization}
                      </h3>

                      <div className={`mt-1 font-mono text-xs uppercase tracking-[0.18em] ${accentText}`}>
                        {milestone.role}
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-platinum/75">
                        {milestone.summary}
                      </p>

                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <div
                              className={`mt-4 flex flex-wrap gap-2 border-t border-platinum/10 pt-4 ${
                                isLeft ? 'md:justify-end' : 'md:justify-start'
                              }`}
                            >
                              {milestone.highlights.map((item) => (
                                <span
                                  key={item}
                                  className="border border-platinum/12 bg-obsidian/65 px-2.5 py-1 font-mono text-[10px] text-platinum/80"
                                >
                                  {item}
                                </span>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <div
                        className={`mt-4 flex items-center gap-1 font-mono text-[9px] uppercase tracking-[0.22em] text-platinum/50 ${
                          isLeft ? 'md:justify-end' : ''
                        }`}
                      >
                        <span>{isExpanded ? 'Hide Details' : 'Inspect Milestone'}</span>
                        <ChevronRight
                          className={`h-3 w-3 transition-transform duration-300 ${
                            isExpanded ? 'rotate-90 text-gold' : ''
                          }`}
                        />
                      </div>
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
