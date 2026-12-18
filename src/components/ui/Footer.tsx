'use client';

import { ArrowUp } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '@/data/portfolio';

export default function Footer() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="relative border-t border-platinum/[0.08] bg-[#05070A] py-16">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-gold">
              FINAL SIGNATURE · SOVEREIGN AI
            </div>
            <div className="mt-3 font-display text-2xl font-medium tracking-[0.06em] text-ice sm:text-4xl">
              {PROFILE.fullName}
            </div>
            <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.22em] text-platinum/65">
              &ldquo;{PROFILE.heroHeadlineLine1} {PROFILE.heroHeadlineLine2}&rdquo;
            </p>
          </div>

          <button
            type="button"
            onClick={() => scrollTo('home')}
            className="inline-flex w-fit items-center gap-2.5 border border-platinum/20 bg-midnight/50 px-5 py-3 font-mono text-[10px] uppercase tracking-[0.22em] text-platinum/80 transition-all hover:border-gold hover:text-gold"
          >
            <span>Return to Apex</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="mt-12 flex flex-wrap gap-x-6 gap-y-2 border-t border-platinum/[0.08] pt-8">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollTo(item.id)}
              className="font-mono text-[10px] uppercase tracking-[0.2em] text-platinum/55 transition-colors hover:text-gold"
            >
              {item.index} — {item.label}
            </button>
          ))}
        </div>

        <div className="mt-8 flex flex-col justify-between gap-2 text-[11px] text-platinum/45 sm:flex-row sm:items-center">
          <span>
            © {new Date().getFullYear()} {PROFILE.fullName}. All rights reserved.
          </span>
          <span className="font-mono text-[10px] tracking-[0.18em]">
            ZENTAVIX PRIVATE LIMITED · TECH SPARK ACADEMY
          </span>
        </div>
      </div>
    </footer>
  );
}
