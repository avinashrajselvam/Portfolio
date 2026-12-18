'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { motion, AnimatePresence } from 'framer-motion';
import { Network } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import { EXPERTISE_DOMAINS } from '@/data/portfolio';

const IntelligenceMatrix3D = dynamic(
  () => import('@/components/three/IntelligenceMatrix3D'),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[380px] items-center justify-center border border-platinum/10 bg-[#080C14] font-mono text-xs tracking-[0.24em] text-platinum/55 sm:h-[460px] lg:h-[520px]">
        INITIALIZING INTELLIGENCE MATRIX...
      </div>
    ),
  }
);

export default function ExpertiseSection() {
  const [selectedId, setSelectedId] = useState<string>(EXPERTISE_DOMAINS[0].id);

  const selected =
    EXPERTISE_DOMAINS.find((d) => d.id === selectedId) || EXPERTISE_DOMAINS[0];
  const connectedDomains = EXPERTISE_DOMAINS.filter((d) =>
    selected.connectedTo.includes(d.id)
  );

  return (
    <section
      id="expertise"
      className="relative overflow-hidden border-t border-platinum/[0.06] bg-obsidian py-24 sm:py-32"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="06"
          eyebrow="Expertise · The Intelligence Matrix"
          title="Interconnected"
          accentWord="Technical Domains."
          description="Select any node in the 3D matrix or domain index below to explore how each discipline connects across intelligent system architecture."
        />

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left: Interactive 3D Matrix */}
          <div className="lg:col-span-7">
            <IntelligenceMatrix3D
              domains={EXPERTISE_DOMAINS}
              selectedId={selectedId}
              onSelect={setSelectedId}
            />
          </div>

          {/* Right: Domain Details & Selector Grid (No fake percentages or rankings) */}
          <div className="space-y-6 lg:col-span-5">
            {/* Active Domain Dossier */}
            <div className="sovereign-glass-gold bracket-gold relative min-h-[210px] p-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selected.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] tracking-[0.24em] text-gold">
                      {selected.code}
                    </span>
                    <span
                      className={`border px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.2em] ${
                        selected.cluster === 'Intelligence'
                          ? 'border-gold/45 text-gold'
                          : selected.cluster === 'Transformation'
                          ? 'border-electric/45 text-electric'
                          : 'border-platinum/30 text-platinum'
                      }`}
                    >
                      {selected.cluster}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-medium text-ice">
                    {selected.label}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-platinum/78">
                    {selected.description}
                  </p>

                  <div className="mt-5 border-t border-platinum/10 pt-4">
                    <div className="mb-2 flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.22em] text-platinum/55">
                      <Network className="h-3 w-3 text-gold" />
                      <span>Connected Domains</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {connectedDomains.map((peer) => (
                        <button
                          key={peer.id}
                          type="button"
                          onClick={() => setSelectedId(peer.id)}
                          className="border border-platinum/15 bg-obsidian/70 px-2.5 py-1 font-mono text-[10px] text-platinum/80 transition-colors hover:border-gold/60 hover:text-gold"
                        >
                          {peer.shortLabel}
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Interactive 10-Domain Matrix Index */}
            <div className="grid grid-cols-2 gap-2.5">
              {EXPERTISE_DOMAINS.map((domain) => {
                const isActive = domain.id === selectedId;
                const isConnected = selected.connectedTo.includes(domain.id);
                return (
                  <button
                    key={domain.id}
                    type="button"
                    onClick={() => setSelectedId(domain.id)}
                    className={`group flex flex-col items-start border p-3.5 text-left transition-all duration-200 ${
                      isActive
                        ? 'border-gold bg-gold/12 text-ice'
                        : isConnected
                        ? 'border-electric/35 bg-midnight/60 text-platinum hover:border-gold/50'
                        : 'border-platinum/10 bg-midnight/35 text-platinum/75 hover:border-platinum/30 hover:text-ice'
                    }`}
                  >
                    <span
                      className={`font-mono text-[9px] tracking-[0.22em] ${
                        isActive ? 'text-gold' : 'text-platinum/45 group-hover:text-gold/80'
                      }`}
                    >
                      {domain.code}
                    </span>
                    <span className="mt-1 font-display text-xs font-medium leading-snug sm:text-[0.82rem]">
                      {domain.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
