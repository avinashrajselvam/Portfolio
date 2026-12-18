'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X, FileText, Layers } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import BlueprintVisual from '@/components/ui/BlueprintVisual';
import { VAULT_PROJECTS, type VaultProject } from '@/data/portfolio';

const VAULT_CATEGORIES: Array<'All' | VaultProject['category']> = [
  'All',
  'Computer Vision',
  'Automation & LLM',
  'Predictive AI',
  'Spatial Systems',
];

export default function ProjectsSection() {
  const [filter, setFilter] = useState<'All' | VaultProject['category']>('All');
  const [activeProject, setActiveProject] = useState<VaultProject | null>(null);

  const visible =
    filter === 'All'
      ? VAULT_PROJECTS
      : VAULT_PROJECTS.filter((p) => p.category === filter);

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProject]);

  return (
    <section
      id="projects"
      className="relative overflow-hidden border-t border-platinum/[0.06] bg-gradient-to-b from-obsidian via-[#080E18] to-obsidian py-24 sm:py-32"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="07"
          eyebrow="Projects · The Innovation Vault"
          title="Research Lab"
          accentWord="Exhibition."
          description="Curated dossiers documenting AI engineering project areas explored during the Here and Now AI internship — presented transparently with zero fabricated metrics."
        />

        {/* Filter Controls */}
        <div className="mb-10 flex flex-wrap items-center gap-2">
          {VAULT_CATEGORIES.map((category) => {
            const isActive = filter === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setFilter(category)}
                className={`border px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] transition-all ${
                  isActive
                    ? 'border-gold bg-gold font-semibold text-obsidian'
                    : 'border-platinum/15 bg-midnight/45 text-platinum/75 hover:border-gold/50 hover:text-ice'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Vault Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((project, idx) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: Math.min(idx * 0.04, 0.2) }}
              className="sovereign-glass group flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-gold/45"
            >
              <BlueprintVisual
                variant={project.blueprintVariant}
                accent={project.accent}
              />

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] tracking-[0.24em] text-gold">
                      {project.code}
                    </span>
                    <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-platinum/50">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="mt-3.5 font-display text-lg font-medium leading-snug text-ice transition-colors group-hover:text-gold-light">
                    {project.title}
                  </h3>

                  <p className="mt-1.5 text-xs text-platinum/60">
                    {project.subtitle}
                  </p>

                  <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-platinum/72">
                    {project.problemStatement}
                  </p>
                </div>

                <div className="mt-6 border-t border-platinum/[0.08] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologyStack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="border border-platinum/12 bg-obsidian/65 px-2 py-0.5 font-mono text-[9px] text-platinum/75"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="mt-5 inline-flex w-full items-center justify-between border border-platinum/15 bg-midnight/60 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-ice transition-all hover:border-gold/65 hover:text-gold"
                  >
                    <span>Open Vault Dossier</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Interactive Project Dossier Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-obsidian/88 p-4 backdrop-blur-xl sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="vault-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="sovereign-glass-gold relative max-h-[90vh] w-full max-w-2xl overflow-y-auto"
            >
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project dossier"
                className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center border border-platinum/25 bg-obsidian/80 text-ice transition-colors hover:border-gold hover:text-gold"
              >
                <X className="h-4 w-4" />
              </button>

              <BlueprintVisual
                variant={activeProject.blueprintVariant}
                accent={activeProject.accent}
              />

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-[10px] tracking-[0.24em] text-gold">
                    {activeProject.code}
                  </span>
                  <span className="h-px w-6 bg-platinum/20" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-platinum/65">
                    {activeProject.category}
                  </span>
                </div>

                <h3
                  id="vault-modal-title"
                  className="mt-3 font-display text-2xl font-medium text-ice sm:text-3xl"
                >
                  {activeProject.title}
                </h3>

                <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-electric">
                  {activeProject.origin}
                </div>

                <div className="mt-7 space-y-6">
                  <div>
                    <div className="mb-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-gold">
                      <Layers className="h-3.5 w-3.5" />
                      <span>Problem Statement</span>
                    </div>
                    <p className="text-sm leading-relaxed text-platinum/80">
                      {activeProject.problemStatement}
                    </p>
                  </div>

                  <div>
                    <div className="mb-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-gold">
                      <FileText className="h-3.5 w-3.5" />
                      <span>Documented Contribution</span>
                    </div>
                    <p className="text-sm leading-relaxed text-platinum/80">
                      {activeProject.documentedContribution}
                    </p>
                  </div>

                  <div>
                    <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.22em] text-gold">
                      Technology &amp; Approach Stack
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {activeProject.technologyStack.map((tech) => (
                        <span
                          key={tech}
                          className="border border-platinum/20 bg-obsidian/70 px-3 py-1.5 font-mono text-[10px] text-ice"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-platinum/10 pt-5 text-xs leading-relaxed text-platinum/55">
                    Public demo links and performance benchmarks are intentionally
                    omitted until verified external artifacts are published.
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
