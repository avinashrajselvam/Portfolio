'use client';

import { Component, ReactNode, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Line } from '@react-three/drei';
import * as THREE from 'three';
import type { ExpertiseDomain } from '@/data/portfolio';

class MatrixErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode; fallback: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

interface MatrixSceneProps {
  domains: ExpertiseDomain[];
  selectedId: string;
  onSelect: (id: string) => void;
  reducedMotion: boolean;
}

function MatrixScene({ domains, selectedId, onSelect, reducedMotion }: MatrixSceneProps) {
  const clusterRef = useRef<THREE.Group>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const activeId = hoveredId || selectedId;
  const activeDomain = domains.find((d) => d.id === activeId) || domains[0];

  const connections = useMemo(() => {
    const pairs: Array<{ from: ExpertiseDomain; to: ExpertiseDomain; key: string }> = [];
    const seen = new Set<string>();
    domains.forEach((from) => {
      from.connectedTo.forEach((targetId) => {
        const key = [from.id, targetId].sort().join('::');
        if (seen.has(key)) return;
        const to = domains.find((d) => d.id === targetId);
        if (!to) return;
        seen.add(key);
        pairs.push({ from, to, key });
      });
    });
    return pairs;
  }, [domains]);

  const frameGeom = useMemo(() => new THREE.EdgesGeometry(new THREE.OctahedronGeometry(3.1, 0)), []);

  useEffect(() => {
    return () => frameGeom.dispose();
  }, [frameGeom]);

  useFrame((_, delta) => {
    if (clusterRef.current && !reducedMotion && !hoveredId) {
      clusterRef.current.rotation.y += Math.min(delta, 0.05) * 0.09;
    }
  });

  return (
    <>
      <ambientLight intensity={0.45} color="#DCE3EC" />
      <directionalLight position={[5, 6, 5]} intensity={1.8} color="#F2DFBA" />
      <directionalLight position={[-5, -4, -3]} intensity={0.8} color="#4E9DFF" />
      <pointLight position={[0, 0, 0]} intensity={1.2} distance={7} color="#D6B779" />

      <group ref={clusterRef}>
        {/* Architectural outer octahedral frame */}
        <lineSegments geometry={frameGeom}>
          <lineBasicMaterial color="#D6B779" transparent opacity={0.14} />
        </lineSegments>

        {/* Equatorial machined ring */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.55, 0.008, 8, 96]} />
          <meshStandardMaterial color="#DCE3EC" metalness={0.9} roughness={0.3} transparent opacity={0.28} />
        </mesh>

        {/* Interconnected neural domain links */}
        {connections.map(({ from, to, key }) => {
          const isHighlighted =
            from.id === activeId || to.id === activeId;
          return (
            <Line
              key={key}
              points={[from.position, to.position]}
              color={
                isHighlighted
                  ? activeDomain.cluster === 'Transformation'
                    ? '#4E9DFF'
                    : '#D6B779'
                  : '#5A6D85'
              }
              lineWidth={isHighlighted ? 1.8 : 0.7}
              transparent
              opacity={isHighlighted ? 0.92 : 0.24}
            />
          );
        })}

        {/* Interactive domain nodes */}
        {domains.map((domain) => {
          const isSelected = domain.id === activeId;
          const isNeighbor = activeDomain.connectedTo.includes(domain.id);
          const color =
            domain.cluster === 'Intelligence'
              ? '#D6B779'
              : domain.cluster === 'Engineering'
              ? '#DCE3EC'
              : '#4E9DFF';

          return (
            <group key={domain.id} position={domain.position}>
              {/* Outer selection halo */}
              {(isSelected || isNeighbor) && (
                <mesh rotation={[Math.PI / 2, 0, 0]}>
                  <ringGeometry args={[isSelected ? 0.28 : 0.2, isSelected ? 0.31 : 0.22, 32]} />
                  <meshBasicMaterial
                    color={isSelected ? '#D6B779' : color}
                    side={THREE.DoubleSide}
                    transparent
                    opacity={isSelected ? 0.9 : 0.45}
                  />
                </mesh>
              )}

              <mesh
                scale={isSelected ? 1.38 : isNeighbor ? 1.1 : 0.85}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect(domain.id);
                }}
                onPointerOver={(e) => {
                  e.stopPropagation();
                  setHoveredId(domain.id);
                  document.body.style.cursor = 'pointer';
                }}
                onPointerOut={() => {
                  setHoveredId(null);
                  document.body.style.cursor = 'auto';
                }}
              >
                <octahedronGeometry args={[0.17, 0]} />
                <meshStandardMaterial
                  color={isSelected ? '#F5F7FA' : color}
                  metalness={0.88}
                  roughness={0.2}
                  emissive={isSelected ? '#D6B779' : color}
                  emissiveIntensity={isSelected ? 1.15 : isNeighbor ? 0.55 : 0.18}
                />
              </mesh>
            </group>
          );
        })}
      </group>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        rotateSpeed={0.55}
        autoRotate={false}
      />
    </>
  );
}

interface IntelligenceMatrix3DProps {
  domains: ExpertiseDomain[];
  selectedId: string;
  onSelect: (id: string) => void;
}

export default function IntelligenceMatrix3D({
  domains,
  selectedId,
  onSelect,
}: IntelligenceMatrix3DProps) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const active = domains.find((d) => d.id === selectedId) || domains[0];

  return (
    <div className="relative h-[380px] w-full overflow-hidden border border-platinum/10 bg-[#080C14] sm:h-[460px] lg:h-[520px]">
      <div aria-hidden="true" className="architectural-grid absolute inset-0 opacity-45" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(214,183,121,0.12), rgba(16,26,41,0.15) 55%, rgba(7,9,13,0.92) 100%)',
        }}
      />

      <MatrixErrorBoundary
        fallback={
          <div className="flex h-full items-center justify-center p-8 text-center">
            <div className="max-w-sm">
              <div className="font-mono text-xs tracking-[0.24em] text-gold">
                {active.code} · {active.cluster.toUpperCase()}
              </div>
              <div className="mt-2 font-display text-2xl text-ice">{active.label}</div>
              <p className="mt-3 text-sm text-platinum/70">{active.description}</p>
            </div>
          </div>
        }
      >
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0.7, 6.2], fov: 44 }}
          gl={{ antialias: true, alpha: true }}
        >
          <MatrixScene
            domains={domains}
            selectedId={selectedId}
            onSelect={onSelect}
            reducedMotion={reducedMotion}
          />
        </Canvas>
      </MatrixErrorBoundary>

      {/* Subtle corner HUD metadata */}
      <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] text-platinum/65">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold" />
        INTERACTIVE 3D MATRIX · DRAG TO ORBIT
      </div>

      <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3 border-t border-platinum/10 pt-3">
        <div>
          <span className="font-mono text-[10px] tracking-[0.22em] text-gold">
            {active.code}
          </span>
          <span className="ml-2 font-display text-sm font-medium text-ice">
            {active.label}
          </span>
        </div>
        <div className="flex items-center gap-4 font-mono text-[9px] tracking-[0.2em] text-platinum/60">
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
            INTELLIGENCE
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rotate-45 bg-platinum" />
            ENGINEERING
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rotate-45 bg-electric" />
            TRANSFORMATION
          </span>
        </div>
      </div>
    </div>
  );
}
