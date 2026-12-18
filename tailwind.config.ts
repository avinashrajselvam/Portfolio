import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        obsidian: '#07090D',
        midnight: '#101A29',
        executive: '#17283C',
        gold: {
          DEFAULT: '#D6B779',
          light: '#E6CFA0',
          muted: '#A68B55',
          dim: 'rgba(214, 183, 121, 0.14)',
        },
        platinum: '#DCE3EC',
        ice: '#F5F7FA',
        electric: '#4E9DFF',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['var(--font-space-grotesk)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-cormorant)', 'Georgia', 'serif'],
        mono: ['var(--font-jetbrains)', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      backgroundImage: {
        'gold-gradient':
          'linear-gradient(135deg, #F0DDB4 0%, #D6B779 45%, #A68B55 100%)',
        'glass-gradient':
          'linear-gradient(145deg, rgba(23, 40, 60, 0.52) 0%, rgba(16, 26, 41, 0.34) 55%, rgba(7, 9, 13, 0.62) 100%)',
        'platinum-gradient':
          'linear-gradient(180deg, #F5F7FA 0%, #DCE3EC 55%, #9AA8BC 100%)',
      },
      boxShadow: {
        sovereign: '0 24px 80px -24px rgba(0, 0, 0, 0.85), inset 0 1px 0 rgba(220, 227, 236, 0.08)',
        goldGlow: '0 0 40px -8px rgba(214, 183, 121, 0.32)',
        blueGlow: '0 0 40px -8px rgba(78, 157, 255, 0.28)',
      },
      animation: {
        'pulse-slow': 'pulse 6s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'scan-vertical': 'scanVertical 7s ease-in-out infinite',
        'drift-line': 'driftLine 10s linear infinite',
      },
      keyframes: {
        scanVertical: {
          '0%, 100%': { transform: 'translateY(-100%)', opacity: '0' },
          '15%': { opacity: '0.75' },
          '85%': { opacity: '0.75' },
          '100%': { transform: 'translateY(100%)', opacity: '0' },
        },
        driftLine: {
          '0%': { strokeDashoffset: '240' },
          '100%': { strokeDashoffset: '0' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
