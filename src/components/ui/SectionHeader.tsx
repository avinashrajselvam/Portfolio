'use client';

import { motion } from 'framer-motion';

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  accentWord?: string;
  description?: string;
  align?: 'left' | 'center';
}

export default function SectionHeader({
  index,
  eyebrow,
  title,
  accentWord,
  description,
  align = 'left',
}: SectionHeaderProps) {
  const isCenter = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-14 md:mb-20 ${isCenter ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}`}
    >
      <div
        className={`mb-5 flex items-center gap-4 ${isCenter ? 'justify-center' : ''}`}
      >
        <span className="font-mono text-xs tracking-[0.26em] text-gold">
          {index}
        </span>
        <span className="h-px w-10 bg-gradient-to-r from-gold/80 to-transparent" />
        <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-platinum/70">
          {eyebrow}
        </span>
      </div>

      <h2 className="font-display text-3xl font-medium leading-[1.08] tracking-[-0.025em] text-ice sm:text-4xl lg:text-5xl">
        {title}
        {accentWord && (
          <>
            {' '}
            <span className="font-serif text-[1.1em] font-normal italic text-gold-foil">
              {accentWord}
            </span>
          </>
        )}
      </h2>

      {description && (
        <p className="mt-5 text-base leading-relaxed text-platinum/70 sm:text-lg">
          {description}
        </p>
      )}
    </motion.div>
  );
}
