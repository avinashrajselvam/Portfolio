'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '@/data/portfolio';

export default function Navigation() {
  const [activeId, setActiveId] = useState<string>('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean
    ) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0 && visible[0].target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -48% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNavigate = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const activeItem = NAV_ITEMS.find((i) => i.id === activeId) || NAV_ITEMS[0];

  return (
    <>
      {/* Top brushed-gold scroll progress rail */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed left-0 right-0 top-0 z-[80] h-[2px] origin-left bg-gradient-to-r from-electric/70 via-gold to-gold-light"
      />

      {/* Minimal Executive Header Bar */}
      <header
        className={`fixed left-0 right-0 top-0 z-[70] transition-all duration-500 ${
          scrolled
            ? 'bg-obsidian/75 backdrop-blur-xl border-b border-platinum/[0.08]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:h-[72px] lg:px-12">
          {/* Brand Monogram */}
          <button
            type="button"
            onClick={() => handleNavigate('home')}
            className="group flex items-center gap-3 text-left"
            aria-label="Scroll to Home"
          >
            <span className="relative flex h-8 w-8 items-center justify-center border border-gold/45 bg-midnight/70 font-display text-xs font-semibold tracking-wider text-gold transition-colors group-hover:border-gold">
              AS
              <span className="absolute -bottom-px -right-px h-1.5 w-1.5 bg-gold" />
            </span>
            <div className="hidden sm:block">
              <div className="font-display text-xs font-medium tracking-[0.22em] text-ice">
                AVINASHRAJ SELVAM
              </div>
              <div className="font-mono text-[9px] tracking-[0.24em] text-gold/80">
                SOVEREIGN AI
              </div>
            </div>
          </button>

          {/* Compact active section status (desktop) */}
          <nav
            aria-label="Primary sections"
            className="hidden items-center gap-1 rounded-full border border-platinum/[0.09] bg-midnight/55 px-2 py-1.5 backdrop-blur-xl xl:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className={`relative rounded-full px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] transition-colors ${
                    isActive
                      ? 'text-obsidian'
                      : 'text-platinum/70 hover:text-ice'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 320, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-gold-gradient"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    <span className={isActive ? 'text-obsidian/70' : 'text-gold/70'}>
                      {item.index}
                    </span>
                    <span>{item.label}</span>
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Active indicator pill on tablet/laptop + Menu Trigger */}
          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-full border border-platinum/10 bg-midnight/60 px-3.5 py-1.5 font-mono text-[10px] tracking-[0.2em] text-platinum/80 backdrop-blur-md md:flex xl:hidden">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              <span className="text-gold">{activeItem.index}</span>
              <span>—</span>
              <span>{activeItem.label}</span>
            </div>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavigate('contact');
              }}
              className="hidden border border-gold/40 bg-gold/[0.08] px-4 py-2 font-mono text-[10px] tracking-[0.22em] text-gold transition-all hover:border-gold hover:bg-gold hover:text-obsidian sm:inline-flex"
            >
              CONNECT
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="flex h-10 w-10 items-center justify-center border border-platinum/15 bg-midnight/70 text-ice transition-colors hover:border-gold/60 hover:text-gold xl:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Subtle Floating Right-Rail Index (large desktop) */}
      <aside
        aria-label="Section index"
        className="fixed right-5 top-1/2 z-[60] hidden -translate-y-1/2 flex-col items-end gap-2.5 2xl:flex"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavigate(item.id)}
              className="group flex items-center gap-2.5 py-0.5 text-right"
              aria-label={`${item.index} ${item.label}`}
            >
              <span
                className={`font-mono text-[9px] tracking-[0.2em] transition-all duration-300 ${
                  isActive
                    ? 'translate-x-0 text-gold opacity-100'
                    : 'translate-x-2 text-platinum/50 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                }`}
              >
                {item.index} — {item.label}
              </span>
              <span
                className={`block h-px transition-all duration-300 ${
                  isActive
                    ? 'w-7 bg-gold'
                    : 'w-2.5 bg-platinum/30 group-hover:w-5 group-hover:bg-gold/70'
                }`}
              />
            </button>
          );
        })}
      </aside>

      {/* Mobile / Tablet Executive Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-[75] flex flex-col bg-obsidian/96 backdrop-blur-2xl xl:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
          >
            <div className="flex h-16 items-center justify-between border-b border-platinum/10 px-5 sm:px-8">
              <div className="font-mono text-[10px] tracking-[0.26em] text-gold">
                SOVEREIGN AI · NAVIGATION
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-10 w-10 items-center justify-center border border-platinum/20 text-ice hover:border-gold hover:text-gold"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <nav className="flex flex-1 flex-col justify-center overflow-y-auto px-6 py-8 sm:px-12">
              <div className="mx-auto w-full max-w-md space-y-1">
                {NAV_ITEMS.map((item, idx) => {
                  const isActive = activeId === item.id;
                  return (
                    <motion.button
                      key={item.id}
                      type="button"
                      initial={{ opacity: 0, x: -18 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 * idx, duration: 0.35 }}
                      onClick={() => handleNavigate(item.id)}
                      className={`flex w-full items-center justify-between border-b border-platinum/[0.08] py-3.5 text-left transition-colors ${
                        isActive ? 'text-gold' : 'text-ice/85 hover:text-gold'
                      }`}
                    >
                      <span className="flex items-center gap-4">
                        <span className="font-mono text-xs tracking-[0.24em] text-gold/80">
                          {item.index}
                        </span>
                        <span className="font-display text-xl font-medium tracking-[0.06em]">
                          {item.label}
                        </span>
                      </span>
                      <span
                        className={`h-1.5 w-1.5 rounded-full transition-opacity ${
                          isActive ? 'bg-gold opacity-100' : 'opacity-0'
                        }`}
                      />
                    </motion.button>
                  );
                })}
              </div>
            </nav>

            <div className="border-t border-platinum/10 px-6 py-5 text-center font-mono text-[10px] tracking-[0.24em] text-platinum/55">
              AVINASHRAJ SELVAM · KANCHIPURAM, INDIA
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
