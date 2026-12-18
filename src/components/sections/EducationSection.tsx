'use client';

import { motion } from 'framer-motion';
import { Award, GraduationCap, ShieldAlert } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import { CERTIFICATION_ENTRIES, EDUCATION_ENTRIES } from '@/data/portfolio';

export default function EducationSection() {
  return (
    <section
      id="education"
      className="relative overflow-hidden border-t border-platinum/[0.06] bg-obsidian py-24 sm:py-32"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="08"
          eyebrow="Education & Certifications"
          title="Digital Credentials"
          accentWord="Archive."
          description="Academic foundation in Artificial Intelligence, Data Science, and Computer Science, alongside documented job simulations and learning records."
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Academic Education */}
          <div className="lg:col-span-7">
            <div className="mb-6 flex items-center gap-3">
              <GraduationCap className="h-4 w-4 text-gold" />
              <h3 className="font-mono text-xs uppercase tracking-[0.26em] text-gold">
                Academic Foundation
              </h3>
            </div>

            <div className="space-y-4">
              {EDUCATION_ENTRIES.map((edu, idx) => (
                <motion.article
                  key={edu.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: idx * 0.08 }}
                  className="sovereign-glass relative p-6 transition-colors duration-300 hover:border-gold/40 sm:p-7"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[10px] tracking-[0.24em] text-gold">
                      {edu.index}
                    </span>
                    <span className="border border-platinum/15 bg-obsidian/60 px-3 py-1 font-mono text-[10px] text-platinum/75">
                      {edu.period}
                    </span>
                  </div>

                  <h4 className="mt-4 font-display text-xl font-medium text-ice sm:text-2xl">
                    {edu.institution}
                  </h4>

                  <div className="mt-1.5 font-mono text-xs uppercase tracking-[0.14em] text-electric">
                    {edu.degree}
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-platinum/72">
                    {edu.details}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>

          {/* Certifications & Job Simulations Archive */}
          <div className="lg:col-span-5">
            <div className="mb-6 flex items-center gap-3">
              <Award className="h-4 w-4 text-gold" />
              <h3 className="font-mono text-xs uppercase tracking-[0.26em] text-gold">
                Certifications &amp; Job Simulations
              </h3>
            </div>

            <div className="space-y-4">
              {CERTIFICATION_ENTRIES.map((cert, idx) => (
                <motion.article
                  key={cert.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: idx * 0.08 }}
                  className="sovereign-glass-gold relative p-6"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] tracking-[0.24em] text-gold">
                      {cert.index}
                    </span>
                    <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-platinum/55">
                      {cert.type}
                    </span>
                  </div>

                  <div className="mt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-electric">
                    {cert.issuer}
                  </div>

                  <h4 className="mt-1.5 font-display text-lg font-medium leading-snug text-ice">
                    {cert.title}
                  </h4>

                  <div className="mt-4 border-t border-platinum/10 pt-3 font-mono text-[9px] uppercase tracking-[0.16em] text-platinum/50">
                    {cert.status}
                  </div>
                </motion.article>
              ))}

              <div className="flex items-start gap-3 border border-platinum/10 bg-midnight/40 p-4 text-xs leading-relaxed text-platinum/62">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-gold/80" />
                <span>
                  Original certificate documents are displayed only when verified
                  image assets or credential links are attached to this archive.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
