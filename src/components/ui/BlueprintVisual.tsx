'use client';

import type { VaultProject } from '@/data/portfolio';

interface BlueprintVisualProps {
  variant: VaultProject['blueprintVariant'];
  accent: VaultProject['accent'];
}

export default function BlueprintVisual({ variant, accent }: BlueprintVisualProps) {
  const strokeMain =
    accent === 'gold'
      ? '#D6B779'
      : accent === 'blue'
      ? '#4E9DFF'
      : '#DCE3EC';
  const strokeSoft =
    accent === 'gold'
      ? 'rgba(214,183,121,0.28)'
      : accent === 'blue'
      ? 'rgba(78,157,255,0.28)'
      : 'rgba(220,227,236,0.24)';

  return (
    <div className="relative h-44 w-full overflow-hidden border-b border-platinum/[0.08] bg-[#06090F]">
      {/* Fine lab grid backdrop */}
      <div
        aria-hidden="true"
        className="architectural-grid-fine absolute inset-0 opacity-60"
      />
      {/* Radial ambient glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            accent === 'gold'
              ? 'radial-gradient(circle at 50% 50%, rgba(214,183,121,0.16), transparent 68%)'
              : accent === 'blue'
              ? 'radial-gradient(circle at 50% 50%, rgba(78,157,255,0.16), transparent 68%)'
              : 'radial-gradient(circle at 50% 50%, rgba(220,227,236,0.12), transparent 68%)',
        }}
      />

      <svg
        viewBox="0 0 360 176"
        className="relative z-10 h-full w-full"
        fill="none"
        aria-hidden="true"
      >
        {/* Framing axes */}
        <line x1="20" y1="88" x2="340" y2="88" stroke={strokeSoft} strokeDasharray="3 5" />
        <line x1="180" y1="16" x2="180" y2="160" stroke={strokeSoft} strokeDasharray="3 5" />

        {variant === 'defect' && (
          <>
            <rect x="86" y="34" width="188" height="108" stroke={strokeSoft} strokeWidth="1" />
            <rect x="108" y="50" width="144" height="76" stroke={strokeMain} strokeWidth="1.2" opacity="0.7" />
            <path d="M120 42H108V54M240 42H252V54M120 134H108V122M240 134H252V122" stroke={strokeMain} strokeWidth="1.6" />
            <rect x="166" y="70" width="44" height="36" stroke="#4E9DFF" strokeWidth="1.4" strokeDasharray="4 3" />
            <circle cx="188" cy="88" r="5" fill={strokeMain} />
            <line x1="86" y1="88" x2="274" y2="88" stroke={strokeMain} strokeWidth="0.9" opacity="0.65" />
          </>
        )}

        {variant === 'vision' && (
          <>
            <polygon points="180,26 244,62 244,114 180,150 116,114 116,62" stroke={strokeSoft} strokeWidth="1" />
            <polygon points="180,44 226,70 226,106 180,132 134,106 134,70" stroke={strokeMain} strokeWidth="1.25" />
            <circle cx="180" cy="88" r="22" stroke={strokeMain} strokeWidth="1.2" />
            <circle cx="180" cy="88" r="5" fill={strokeMain} />
            {[116, 244].map((x) => (
              <circle key={x} cx={x} cy="88" r="3" fill={strokeMain} />
            ))}
          </>
        )}

        {variant === 'triage' && (
          <>
            <rect x="52" y="66" width="60" height="44" stroke={strokeSoft} strokeWidth="1.1" />
            <rect x="150" y="56" width="60" height="64" stroke={strokeMain} strokeWidth="1.3" />
            <rect x="248" y="34" width="60" height="28" stroke={strokeSoft} strokeWidth="1" />
            <rect x="248" y="74" width="60" height="28" stroke={strokeMain} strokeWidth="1.2" />
            <rect x="248" y="114" width="60" height="28" stroke={strokeSoft} strokeWidth="1" />
            <path d="M112 88H150M210 72L248 48M210 88H248M210 104L248 128" stroke={strokeMain} strokeWidth="1.1" />
            <circle cx="180" cy="88" r="6" fill={strokeMain} />
          </>
        )}

        {variant === 'resume' && (
          <>
            <rect x="64" y="36" width="68" height="104" stroke={strokeSoft} strokeWidth="1.1" />
            {[54, 68, 82, 96, 110].map((y, idx) => (
              <line key={y} x1="76" y1={y} x2={idx % 2 === 0 ? 118 : 108} y2={y} stroke={strokeMain} strokeWidth="1.2" opacity="0.7" />
            ))}
            <path d="M132 88H166" stroke={strokeMain} strokeWidth="1.2" />
            <polygon points="180,62 214,88 180,114 146,88" stroke={strokeMain} strokeWidth="1.25" />
            <path d="M214 88H246" stroke={strokeMain} strokeWidth="1.2" />
            <rect x="246" y="48" width="54" height="80" stroke={strokeMain} strokeWidth="1.2" />
            <circle cx="273" cy="88" r="10" stroke={strokeMain} strokeWidth="1.2" />
            <path d="M268 88L272 92L279 84" stroke={strokeMain} strokeWidth="1.4" />
          </>
        )}

        {variant === 'energy' && (
          <>
            <path d="M40 124 C90 120, 108 56, 152 68 C196 80, 210 42, 256 62 C288 76, 304 98, 326 84" stroke={strokeMain} strokeWidth="1.6" />
            <path d="M40 132 C98 118, 128 96, 180 96 C232 96, 260 116, 326 106" stroke={strokeSoft} strokeWidth="1.1" />
            {[152, 256].map((x, i) => (
              <circle key={x} cx={x} cy={i === 0 ? 68 : 62} r="4.5" fill={strokeMain} />
            ))}
            <rect x="136" y="34" width="88" height="108" stroke={strokeSoft} strokeWidth="0.9" strokeDasharray="3 4" />
          </>
        )}

        {variant === 'fraud' && (
          <>
            {[46, 74, 102, 130].map((r, i) => (
              <circle key={r} cx="180" cy="88" r={r * 0.48} stroke={i === 2 ? strokeMain : strokeSoft} strokeWidth={i === 2 ? '1.3' : '0.9'} />
            ))}
            <line x1="180" y1="88" x2="232" y2="52" stroke={strokeMain} strokeWidth="1.3" />
            <circle cx="232" cy="52" r="5" fill="#D6B779" />
            <circle cx="136" cy="110" r="3" fill={strokeMain} />
            <circle cx="204" cy="122" r="3" fill={strokeMain} />
            <circle cx="152" cy="54" r="2.5" fill={strokeSoft} />
          </>
        )}

        {variant === 'disruption' && (
          <>
            <path d="M48 118 Q130 46 180 88 T312 60" stroke={strokeMain} strokeWidth="1.4" />
            <path d="M48 118 Q150 132 230 98 T312 104" stroke={strokeSoft} strokeWidth="1" strokeDasharray="4 4" />
            {[
              [48, 118],
              [180, 88],
              [312, 60],
            ].map(([cx, cy]) => (
              <circle key={cx} cx={cx} cy={cy} r="5" fill="#07090D" stroke={strokeMain} strokeWidth="1.5" />
            ))}
          </>
        )}

        {variant === 'drone' && (
          <>
            <path d="M88 46H272V130H88Z" stroke={strokeSoft} strokeWidth="1" />
            <path d="M88 74H272M88 102H272M148 46V130M212 46V130" stroke={strokeSoft} strokeWidth="0.7" />
            <path d="M108 62H252L232 90H128L108 116H252" stroke={strokeMain} strokeWidth="1.2" strokeDasharray="5 3" />
            <circle cx="180" cy="88" r="14" stroke={strokeMain} strokeWidth="1.3" />
            <circle cx="180" cy="88" r="4" fill={strokeMain} />
          </>
        )}

        {variant === 'ar' && (
          <>
            <polygon points="180,32 260,72 180,112 100,72" stroke={strokeMain} strokeWidth="1.2" />
            <polygon points="180,64 260,104 180,144 100,104" stroke={strokeSoft} strokeWidth="1" />
            <line x1="180" y1="32" x2="180" y2="144" stroke={strokeSoft} strokeWidth="0.9" />
            <line x1="100" y1="72" x2="100" y2="104" stroke={strokeMain} strokeWidth="1" />
            <line x1="260" y1="72" x2="260" y2="104" stroke={strokeMain} strokeWidth="1" />
            <circle cx="180" cy="88" r="5" fill={strokeMain} />
          </>
        )}
      </svg>

      {/* Subtle corner index tag */}
      <div className="pointer-events-none absolute left-3 top-3 flex items-center gap-1.5 font-mono text-[9px] tracking-[0.22em] text-platinum/55">
        <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: strokeMain }} />
        SCHEMATIC
      </div>
    </div>
  );
}
