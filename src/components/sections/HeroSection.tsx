'use client';

import { useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import gsap from 'gsap';
import { ArrowDownRight, ArrowUpRight, Mail, Sparkles } from 'lucide-react';
import { PROFILE } from '@/data/portfolio';
import { assetPath } from '@/lib/assets';

const IntelligenceCoreCanvas = dynamic(
  () => import('@/components/three/IntelligenceCoreCanvas'),
  {
    ssr: false,
    loading: () => (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-obsidian"
      />
    ),
  }
);

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.from('.hero-stagger', {
        y: 30,
        opacity: 0,
        duration: 0.9,
        stagger: 0.08,
        clearProps: 'transform',
      }).from(
        '.hero-portrait-shell',
        {
          scale: 0.94,
          y: 28,
          opacity: 0,
          duration: 1.05,
          clearProps: 'transform',
        },
        '-=0.7'
      );

      // Subtle floating gold frame drift
      gsap.to('.hero-float-frame', {
        y: -10,
        duration: 4.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-obsidian pb-16 pt-24 sm:pt-28 lg:pb-20 lg:pt-24"
    >
      {/* Full-bleed Custom 3D Intelligence Core */}
      <IntelligenceCoreCanvas />

      {/* Architectural atmospheric gradients for crisp contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            'radial-gradient(ellipse 68% 60% at 72% 48%, rgba(214,183,121,0.12) 0%, rgba(16,26,41,0.22) 48%, rgba(7,9,13,0.94) 82%), linear-gradient(90deg, rgba(7,9,13,0.92) 0%, rgba(7,9,13,0.68) 44%, rgba(7,9,13,0.28) 76%, rgba(7,9,13,0.72) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="architectural-grid pointer-events-none absolute inset-0 z-[1] opacity-40"
      />

      {/* Bottom obsidian blend into About section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 z-[2] h-32 bg-gradient-to-t from-obsidian via-obsidian/70 to-transparent"
      />

      {/* Main Hero Grid */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12">
        {/* LEFT SIDE: Executive Signature */}
        <div className="order-1 flex flex-col items-start lg:col-span-7">
          <div className="hero-stagger mb-5 inline-flex items-center gap-3 border border-gold/30 bg-midnight/60 px-4 py-1.5 backdrop-blur-md">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold" />
            <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-gold">
              SOVEREIGN AI · 01 — HOME
            </span>
          </div>

          <div className="hero-stagger">
            <p className="font-display text-sm font-medium tracking-[0.28em] text-platinum sm:text-base">
              {PROFILE.fullName}
            </p>
            <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.22em] text-gold/85 sm:text-xs">
              {PROFILE.identityLine}
            </p>
          </div>

          <h1 className="hero-stagger mt-7 font-display text-[2.45rem] font-medium leading-[1.03] tracking-[-0.03em] text-ice sm:text-6xl xl:text-[4.35rem]">
            <span className="block">{PROFILE.heroHeadlineLine1}</span>
            <span className="mt-1 block text-gold-foil">
              {PROFILE.heroHeadlineLine2}
            </span>
          </h1>

          <p className="hero-stagger mt-6 max-w-xl text-base leading-relaxed text-platinum/78 sm:text-lg">
            {PROFILE.heroSubheading}
          </p>

          {/* Dual Executive Positioning */}
          <div className="hero-stagger mt-8 grid w-full max-w-xl grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="sovereign-glass relative px-4 py-3.5">
              <div className="font-mono text-[9px] uppercase tracking-[0.24em] text-gold">
                Founder
              </div>
              <div className="mt-1 font-display text-sm font-medium tracking-[0.04em] text-ice">
                Zentavix Private Limited
              </div>
            </div>
            <div className="sovereign-glass relative px-4 py-3.5">
              <div className="font-mono text-[9px] uppercase tracking-[0.24em] text-electric">
                Co-Founder
              </div>
              <div className="mt-1 font-display text-sm font-medium tracking-[0.04em] text-ice">
                Tech Spark Academy
              </div>
            </div>
          </div>

          {/* Primary Action CTAs */}
          <div className="hero-stagger mt-9 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => scrollTo('journey')}
              className="group inline-flex items-center gap-2.5 bg-gold-gradient px-6 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-obsidian transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-goldGlow"
            >
              <span>Explore My Journey</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo('projects')}
              className="group inline-flex items-center gap-2.5 border border-platinum/25 bg-midnight/60 px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.2em] text-ice backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/70 hover:text-gold"
            >
              <span>Discover My Work</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="group inline-flex items-center gap-2 px-3 py-3 font-mono text-[11px] uppercase tracking-[0.2em] text-platinum/80 transition-colors hover:text-gold"
            >
              <Mail className="h-3.5 w-3.5 text-gold" />
              <span className="border-b border-platinum/30 pb-0.5 group-hover:border-gold">
                Let&apos;s Connect
              </span>
            </button>
          </div>
        </div>

        {/* RIGHT SIDE: Exact Authentic Portrait in Architectural 3D Environment */}
        <div className="order-2 flex justify-center lg:col-span-5 lg:justify-end">
          <div className="hero-portrait-shell relative w-full max-w-[330px] sm:max-w-[370px] lg:max-w-[390px] xl:max-w-[420px]">
            {/* Volumetric spotlight halo behind portrait */}
            <div
              aria-hidden="true"
              className="absolute -inset-10 -z-10 rounded-full opacity-55 blur-3xl"
              style={{
                background:
                  'radial-gradient(circle at 50% 35%, rgba(214,183,121,0.34), rgba(78,157,255,0.14) 52%, transparent 74%)',
              }}
            />

            {/* Back offset architectural metallic frame */}
            <div
              aria-hidden="true"
              className="hero-float-frame absolute -right-4 -top-4 bottom-8 left-8 border border-gold/35 bg-gradient-to-br from-executive/25 via-transparent to-midnight/40"
            />

            {/* Subtle secondary blueprint frame */}
            <div
              aria-hidden="true"
              className="absolute -bottom-4 -left-4 right-10 top-10 border border-electric/25"
            />

            {/* Animated SVG light trails / intelligent network motif around frame */}
            <svg
              aria-hidden="true"
              viewBox="0 0 420 740"
              className="pointer-events-none absolute -inset-6 z-20 h-[calc(100%+48px)] w-[calc(100%+48px)]"
              fill="none"
            >
              <path
                d="M18 110 L18 18 L120 18"
                stroke="rgba(214,183,121,0.85)"
                strokeWidth="1.5"
              />
              <path
                d="M402 630 L402 722 L300 722"
                stroke="rgba(214,183,121,0.85)"
                strokeWidth="1.5"
              />
              <path
                d="M402 220 L402 90 L355 48"
                stroke="rgba(78,157,255,0.5)"
                strokeWidth="1"
                strokeDasharray="6 6"
                className="animate-drift-line"
              />
              <path
                d="M18 520 L18 655 L68 700"
                stroke="rgba(214,183,121,0.45)"
                strokeWidth="1"
                strokeDasharray="5 5"
                className="animate-drift-line"
              />
              <circle cx="18" cy="110" r="3" fill="#D6B779" />
              <circle cx="402" cy="630" r="3" fill="#D6B779" />
              <circle cx="355" cy="48" r="2.5" fill="#4E9DFF" />
              <circle cx="68" cy="700" r="2.5" fill="#D6B779" />
            </svg>

            {/* Primary Portrait Enclosure — exact 9:16 aspect preserves natural proportions */}
            <div className="relative z-10 overflow-hidden border border-gold/45 bg-midnight/90 p-2 shadow-sovereign backdrop-blur-sm">
              <div className="relative aspect-[9/16] w-full overflow-hidden bg-[#0A0E16]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={assetPath(PROFILE.portraitPath)}
                  alt="Avinashraj Selvam — Founder of Zentavix Private Limited and Co-Founder of Tech Spark Academy"
                  className="h-full w-full object-cover object-top"
                  loading="eager"
                  decoding="async"
                />

                {/* Subtle cinematic edge vignette ONLY — keeps face, suit and expression completely clear */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(7,9,13,0.12) 0%, transparent 18%, transparent 78%, rgba(7,9,13,0.58) 100%)',
                  }}
                />

                {/* Subtle gold bottom architectural nameplate */}
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between border border-platinum/15 bg-obsidian/72 px-3 py-2 backdrop-blur-md">
                  <div>
                    <div className="font-display text-[11px] font-medium tracking-[0.16em] text-ice">
                      {PROFILE.fullName}
                    </div>
                    <div className="font-mono text-[8.5px] uppercase tracking-[0.2em] text-gold">
                      Founder · Zentavix
                    </div>
                  </div>
                  <Sparkles className="h-3.5 w-3.5 text-gold/80" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="pointer-events-none absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex">
        <span className="font-mono text-[9px] uppercase tracking-[0.28em] text-platinum/55">
          Scroll to Explore
        </span>
        <span className="h-8 w-px bg-gradient-to-b from-gold/80 to-transparent" />
      </div>
    </section>
  );
}
