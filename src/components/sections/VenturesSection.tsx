'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, Layers, Sparkles } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import { VENTURES } from '@/data/portfolio';

export default function VenturesSection() {
  return (
    <section
      id="ventures"
      className="relative overflow-hidden border-t border-platinum/[0.06] bg-gradient-to-b from-obsidian via-[#0A111C] to-obsidian py-24 sm:py-32"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="05"
          eyebrow="Ventures · Business Leadership"
          title="Building Ventures of"
          accentWord="Enduring Purpose."
          description="Two distinct leadership platforms united by one standard: engineering intelligence that drives both business capability and human learning."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {VENTURES.map((venture, idx) => {
            const isGold = venture.accent === 'gold';
            return (
              <motion.article
                key={venture.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.75, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className={`group relative flex h-full flex-col justify-between overflow-hidden border p-7 sm:p-10 ${
                  isGold
                    ? 'border-gold/30 bg-gradient-to-br from-[#12171F] via-[#0B0F17] to-[#07090D]'
                    : 'border-electric/30 bg-gradient-to-br from-[#0D1A2B] via-[#0A1220] to-[#07090D]'
                }`}
              >
                {/* Distinct venture identity visual motif */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-12 h-64 w-64 rounded-full opacity-25 blur-3xl transition-opacity duration-500 group-hover:opacity-40"
                  style={{
                    background: isGold
                      ? 'radial-gradient(circle, rgba(214,183,121,0.55), transparent 68%)'
                      : 'radial-gradient(circle, rgba(78,157,255,0.52), transparent 68%)',
                  }}
                />

                {/* Distinct architectural geometric emblem */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 180 180"
                  className="pointer-events-none absolute right-6 top-6 h-28 w-28 opacity-[0.14] transition-transform duration-700 group-hover:scale-105 sm:h-36 sm:w-36"
                  fill="none"
                >
                  {isGold ? (
                    <>
                      <polygon points="90,12 162,54 162,126 90,168 18,126 18,54" stroke="#D6B779" strokeWidth="1.5" />
                      <polygon points="90,34 142,64 142,116 90,146 38,116 38,64" stroke="#D6B779" strokeWidth="1" />
                      <line x1="18" y1="54" x2="162" y2="126" stroke="#D6B779" strokeWidth="0.9" />
                      <line x1="162" y1="54" x2="18" y2="126" stroke="#D6B779" strokeWidth="0.9" />
                    </>
                  ) : (
                    <>
                      <circle cx="90" cy="90" r="72" stroke="#4E9DFF" strokeWidth="1.2" strokeDasharray="6 4" />
                      <rect x="44" y="44" width="92" height="92" transform="rotate(45 90 90)" stroke="#4E9DFF" strokeWidth="1.2" />
                      <circle cx="90" cy="90" r="24" stroke="#DCE3EC" strokeWidth="1.2" />
                      <line x1="90" y1="10" x2="90" y2="170" stroke="#4E9DFF" strokeWidth="0.7" />
                      <line x1="10" y1="90" x2="170" y2="90" stroke="#4E9DFF" strokeWidth="0.7" />
                    </>
                  )}
                </svg>

                <div className="relative z-10">
                  <div className="flex flex-wrap items-center gap-3">
                    <span
                      className={`flex h-12 w-12 items-center justify-center border font-display text-sm font-semibold tracking-wider ${
                        isGold
                          ? 'border-gold/50 bg-gold/10 text-gold'
                          : 'border-electric/50 bg-electric/10 text-electric'
                      }`}
                    >
                      {venture.monogram}
                    </span>
                    <div>
                      <div className="font-mono text-[9px] uppercase tracking-[0.26em] text-platinum/55">
                        {venture.index}
                      </div>
                      <div
                        className={`font-mono text-[11px] uppercase tracking-[0.2em] ${
                          isGold ? 'text-gold' : 'text-electric'
                        }`}
                      >
                        {venture.role}
                      </div>
                    </div>
                  </div>

                  <h3 className="mt-7 font-display text-2xl font-medium tracking-[0.02em] text-ice sm:text-3xl">
                    {venture.name}
                  </h3>

                  <p
                    className={`mt-3 font-serif text-xl italic leading-snug sm:text-2xl ${
                      isGold ? 'text-gold-light' : 'text-[#A8CEFF]'
                    }`}
                  >
                    &ldquo;{venture.tagline}&rdquo;
                  </p>

                  <p className="mt-5 text-sm leading-relaxed text-platinum/75 sm:text-[0.95rem]">
                    {venture.description}
                  </p>

                  {/* Focus Areas */}
                  <div className="mt-8">
                    <div className="mb-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-platinum/55">
                      {isGold ? (
                        <Layers className="h-3.5 w-3.5 text-gold" />
                      ) : (
                        <Sparkles className="h-3.5 w-3.5 text-electric" />
                      )}
                      <span>Strategic Focus Areas</span>
                    </div>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {venture.focusAreas.map((area) => (
                        <div
                          key={area}
                          className="flex items-center gap-2.5 border border-platinum/[0.08] bg-obsidian/55 px-3 py-2 text-xs text-platinum/82"
                        >
                          <span
                            className={`h-1.5 w-1.5 shrink-0 rotate-45 ${
                              isGold ? 'bg-gold' : 'bg-electric'
                            }`}
                          />
                          <span>{area}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Verified External Link */}
                <div className="relative z-10 mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-platinum/10 pt-6">
                  <span className="font-mono text-[10px] tracking-[0.14em] text-platinum/55">
                    {venture.website.replace(/^https?:\/\//, '')}
                  </span>
                  <a
                    href={venture.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 px-5 py-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] transition-all duration-300 hover:-translate-y-0.5 ${
                      isGold
                        ? 'bg-gold-gradient text-obsidian hover:shadow-goldGlow'
                        : 'border border-electric/70 bg-electric/15 text-ice hover:bg-electric hover:text-obsidian hover:shadow-blueGlow'
                    }`}
                  >
                    <span>Visit Website</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
