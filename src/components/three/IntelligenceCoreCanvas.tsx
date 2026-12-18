'use client';

import { Component, ReactNode, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Html } from '@react-three/drei';
import * as THREE from 'three';

/* ---------------- Custom GLSL Shaders ---------------- */

const CORE_VERTEX_SHADER = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying vec3 vLocalPos;

  void main() {
    vLocalPos = position;
    vNormal = normalize(normalMatrix * normal);
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vViewPosition = -mvPosition.xyz;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const CORE_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform vec3 uColorBase;
  uniform vec3 uColorGold;
  uniform vec3 uColorBlue;

  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying vec3 vLocalPos;

  void main() {
    vec3 viewDir = normalize(vViewPosition);
    vec3 normal = normalize(vNormal);

    float fresnel = pow(1.0 - max(dot(viewDir, normal), 0.0), 2.8);

    // Architectural brushed strata
    float strata = sin(vLocalPos.y * 18.0 + uTime * 0.45) * 0.5 + 0.5;
    float fineLines = smoothstep(0.92, 0.99, sin(vLocalPos.y * 64.0));

    // Sweeping gold scan plane
    float sweep = smoothstep(0.18, 0.0, abs(vLocalPos.y - sin(uTime * 0.55) * 1.15));

    // Secondary controlled blue energy pulse
    float bluePulse = smoothstep(0.28, 0.0, abs(vLocalPos.x + cos(uTime * 0.38) * 1.05));

    vec3 col = uColorBase;
    col = mix(col, uColorGold * 0.85, fresnel * 0.88);
    col += uColorGold * sweep * 0.55;
    col += uColorGold * fineLines * 0.14;
    col += uColorBlue * bluePulse * 0.18 * (0.35 + strata * 0.65);

    float alpha = clamp(0.68 + fresnel * 0.28 + sweep * 0.12, 0.0, 0.95);
    gl_FragColor = vec4(col, alpha);
  }
`;

const PARTICLE_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  attribute float aScale;
  attribute float aPhase;
  attribute vec3 aColor;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vColor = aColor;
    vec3 pos = position;
    pos.y += sin(uTime * 0.35 + aPhase) * 0.18;
    pos.x += cos(uTime * 0.22 + aPhase * 1.3) * 0.12;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = aScale * uPixelRatio * (180.0 / max(-mvPosition.z, 1.5));
    vAlpha = smoothstep(16.0, 3.0, -mvPosition.z) * (0.45 + 0.35 * sin(uTime * 0.9 + aPhase));
  }
`;

const PARTICLE_FRAGMENT_SHADER = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;
    float strength = pow(1.0 - dist * 2.0, 2.2);
    gl_FragColor = vec4(vColor, strength * vAlpha);
  }
`;

/* ---------------- WebGL Error Boundary ---------------- */

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, ErrorBoundaryState> {
  constructor(props: { children: ReactNode; fallback: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

/* ---------------- Precision Instanced Ring Ticks ---------------- */

function PrecisionTickRing({
  radius,
  count,
  color,
  rotation,
  tickLength = 0.12,
}: {
  radius: number;
  count: number;
  color: string;
  rotation: [number, number, number];
  tickLength?: number;
}) {
  const meshRef = useRef<THREE.InstancedMesh>(null);

  useEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const isMajor = i % 6 === 0;
      dummy.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0);
      dummy.rotation.set(0, 0, angle);
      dummy.scale.set(isMajor ? 1.8 : 0.85, isMajor ? 1.3 : 0.75, 1);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }, [radius, count]);

  return (
    <group rotation={rotation}>
      <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
        <boxGeometry args={[tickLength, 0.016, 0.016]} />
        <meshStandardMaterial
          color={color}
          metalness={0.92}
          roughness={0.28}
          emissive={color}
          emissiveIntensity={0.25}
        />
      </instancedMesh>
    </group>
  );
}

/* ---------------- Core Computational Structure ---------------- */

function IntelligenceCoreScene({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Group>(null);
  const midRingRef = useRef<THREE.Group>(null);
  const innerCageRef = useRef<THREE.Group>(null);
  const pulsesRef = useRef<THREE.Group>(null);
  const { pointer, viewport } = useThree();

  const coreUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColorBase: { value: new THREE.Color('#0c1421') },
      uColorGold: { value: new THREE.Color('#D6B779') },
      uColorBlue: { value: new THREE.Color('#4E9DFF') },
    }),
    []
  );

  const particleUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: typeof window !== 'undefined' ? Math.min(window.devicePixelRatio, 1.75) : 1 },
    }),
    []
  );

  // Build deterministic architectural nodes & procedural neural spline conduits
  const { nodes, curves, tubeGeometries } = useMemo(() => {
    const generatedNodes: THREE.Vector3[] = [];
    const rings = [
      { r: 2.35, y: 0.95, count: 6, phase: 0.2 },
      { r: 2.85, y: 0.0, count: 8, phase: 0.65 },
      { r: 2.3, y: -1.0, count: 6, phase: 0.45 },
    ];

    rings.forEach(({ r, y, count, phase }) => {
      for (let i = 0; i < count; i++) {
        const a = (i / count) * Math.PI * 2 + phase;
        generatedNodes.push(
          new THREE.Vector3(Math.cos(a) * r, y + Math.sin(i * 1.7) * 0.22, Math.sin(a) * r)
        );
      }
    });

    const builtCurves: THREE.CatmullRomCurve3[] = [];
    for (let i = 0; i < generatedNodes.length; i++) {
      const start = generatedNodes[i];
      const next = generatedNodes[(i + 1) % generatedNodes.length];
      const cross = generatedNodes[(i + 7) % generatedNodes.length];

      // Orbital conduit
      const midA = start
        .clone()
        .add(next)
        .multiplyScalar(0.5)
        .multiplyScalar(1.08);
      builtCurves.push(new THREE.CatmullRomCurve3([start, midA, next]));

      // Radial pathway into the central core
      if (i % 2 === 0) {
        const innerAnchor = start.clone().normalize().multiplyScalar(0.82);
        const arcMid = start
          .clone()
          .multiplyScalar(0.55)
          .add(new THREE.Vector3(0, (i % 4 === 0 ? 1 : -1) * 0.45, 0));
        builtCurves.push(new THREE.CatmullRomCurve3([start, arcMid, innerAnchor]));
      }

      // Cross-lattice link
      if (i % 4 === 0) {
        const midCross = start
          .clone()
          .add(cross)
          .multiplyScalar(0.45)
          .add(new THREE.Vector3(0, 0.25, 0));
        builtCurves.push(new THREE.CatmullRomCurve3([start, midCross, cross]));
      }
    }

    const geoms = builtCurves.map(
      (curve) => new THREE.TubeGeometry(curve, 32, 0.0085, 6, false)
    );

    return { nodes: generatedNodes, curves: builtCurves, tubeGeometries: geoms };
  }, []);

  // Build volumetric particle buffers
  const particleGeometry = useMemo(() => {
    const count = 420;
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const phases = new Float32Array(count);
    const colors = new Float32Array(count * 3);

    const gold = new THREE.Color('#D6B779');
    const silver = new THREE.Color('#DCE3EC');
    const blue = new THREE.Color('#4E9DFF');

    for (let i = 0; i < count; i++) {
      // Pseudo-deterministic spread using golden ratio harmonics
      const t = i / count;
      const theta = i * 2.3999632;
      const phi = Math.acos(1 - 2 * ((i * 0.6180339887) % 1));
      const radius = 2.4 + ((i * 1.37) % 5.2);

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.cos(phi) * 0.72;
      positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);

      scales[i] = 0.06 + (t * 0.14) % 0.12;
      phases[i] = i * 0.43;

      const paletteChoice = i % 10;
      const c = paletteChoice < 5 ? gold : paletteChoice < 8 ? silver : blue;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geom.setAttribute('aScale', new THREE.BufferAttribute(scales, 1));
    geom.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    geom.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));
    return geom;
  }, []);

  // Wireframe edges for precision architectural monolith
  const { outerEdgeGeom, innerEdgeGeom, corePrismGeom } = useMemo(() => {
    const prism = new THREE.OctahedronGeometry(1.12, 0);
    const outerFrame = new THREE.IcosahedronGeometry(1.82, 0);
    const innerFrame = new THREE.OctahedronGeometry(1.42, 0);
    return {
      corePrismGeom: prism,
      outerEdgeGeom: new THREE.EdgesGeometry(outerFrame),
      innerEdgeGeom: new THREE.EdgesGeometry(innerFrame),
    };
  }, []);

  useEffect(() => {
    return () => {
      tubeGeometries.forEach((g) => g.dispose());
      particleGeometry.dispose();
      outerEdgeGeom.dispose();
      innerEdgeGeom.dispose();
      corePrismGeom.dispose();
    };
  }, [tubeGeometries, particleGeometry, outerEdgeGeom, innerEdgeGeom, corePrismGeom]);

  useFrame((state, delta) => {
    const clampedDelta = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();
    const speed = reducedMotion ? 0.12 : 1.0;

    coreUniforms.uTime.value = t * speed;
    particleUniforms.uTime.value = t * speed;

    if (groupRef.current) {
      const targetX = viewport.width > 9 ? 1.55 : 0.0;
      const scrollRatio =
        typeof window !== 'undefined'
          ? Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.4)
          : 0;

      groupRef.current.position.x = THREE.MathUtils.lerp(
        groupRef.current.position.x,
        targetX + pointer.x * 0.25,
        0.04
      );
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        0.05 + pointer.y * 0.16 - scrollRatio * 0.65,
        0.04
      );
      groupRef.current.rotation.y += clampedDelta * 0.085 * speed;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        0.16 - pointer.y * 0.08 + scrollRatio * 0.18,
        0.04
      );
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += clampedDelta * 0.09 * speed;
    }
    if (midRingRef.current) {
      midRingRef.current.rotation.z -= clampedDelta * 0.13 * speed;
    }
    if (innerCageRef.current) {
      innerCageRef.current.rotation.y -= clampedDelta * 0.18 * speed;
      innerCageRef.current.rotation.x += clampedDelta * 0.08 * speed;
    }

    // Animate traveling pulse beads along neural pathways
    if (pulsesRef.current && !reducedMotion) {
      pulsesRef.current.children.forEach((child, idx) => {
        const curve = curves[idx % curves.length];
        if (!curve) return;
        const u = (t * (0.14 + (idx % 3) * 0.045) + idx * 0.21) % 1;
        curve.getPointAt(u, child.position);
      });
    }
  });

  return (
    <>
      <ambientLight intensity={0.28} color="#DCE3EC" />
      <directionalLight position={[6, 8, 5]} intensity={1.85} color="#F2DFBA" />
      <directionalLight position={[-6, -4, 3]} intensity={0.85} color="#4E9DFF" />
      <pointLight position={[0, 0, 2.5]} intensity={1.6} distance={10} color="#D6B779" />

      <group ref={groupRef} scale={viewport.width > 9 ? 1.02 : 0.78}>
        <Float speed={reducedMotion ? 0.2 : 1.1} rotationIntensity={0.08} floatIntensity={0.22}>
          {/* Central Smoked-Obsidian Custom GLSL Monolith */}
          <mesh geometry={corePrismGeom}>
            <shaderMaterial
              vertexShader={CORE_VERTEX_SHADER}
              fragmentShader={CORE_FRAGMENT_SHADER}
              uniforms={coreUniforms}
              transparent
              depthWrite={false}
            />
          </mesh>

          {/* Inner Architectural Metallic Facets */}
          <group ref={innerCageRef}>
            <lineSegments geometry={innerEdgeGeom}>
              <lineBasicMaterial color="#D6B779" transparent opacity={0.72} />
            </lineSegments>
            <mesh scale={0.42}>
              <octahedronGeometry args={[1, 0]} />
              <meshStandardMaterial
                color="#D6B779"
                metalness={0.96}
                roughness={0.18}
                emissive="#A68B55"
                emissiveIntensity={0.45}
              />
            </mesh>
          </group>

          {/* Outer Precision Polyhedral Truss */}
          <lineSegments geometry={outerEdgeGeom}>
            <lineBasicMaterial color="#DCE3EC" transparent opacity={0.26} />
          </lineSegments>

          {/* Precision Machined Gimbal Ring A */}
          <group ref={outerRingRef} rotation={[Math.PI * 0.36, 0.22, 0]}>
            <mesh>
              <torusGeometry args={[2.95, 0.014, 16, 128]} />
              <meshStandardMaterial color="#D6B779" metalness={0.94} roughness={0.24} />
            </mesh>
            <mesh>
              <torusGeometry args={[3.14, 0.006, 8, 128]} />
              <meshStandardMaterial color="#DCE3EC" metalness={0.85} roughness={0.3} />
            </mesh>
            <PrecisionTickRing radius={2.82} count={72} color="#D6B779" rotation={[0, 0, 0]} />
          </group>

          {/* Precision Machined Gimbal Ring B */}
          <group ref={midRingRef} rotation={[-Math.PI * 0.28, -0.42, 0.3]}>
            <mesh>
              <torusGeometry args={[2.42, 0.018, 16, 96]} />
              <meshStandardMaterial color="#17283C" metalness={0.92} roughness={0.25} />
            </mesh>
            <mesh>
              <torusGeometry args={[2.42, 0.006, 8, 96]} />
              <meshStandardMaterial color="#4E9DFF" emissive="#4E9DFF" emissiveIntensity={0.6} />
            </mesh>
            <PrecisionTickRing
              radius={2.32}
              count={48}
              color="#4E9DFF"
              rotation={[0, 0, 0]}
              tickLength={0.08}
            />
          </group>

          {/* Procedural Neural Pathways */}
          {tubeGeometries.map((geom, i) => (
            <mesh key={i} geometry={geom}>
              <meshStandardMaterial
                color={i % 5 === 0 ? '#4E9DFF' : i % 2 === 0 ? '#D6B779' : '#8FA2BA'}
                metalness={0.85}
                roughness={0.3}
                transparent
                opacity={i % 5 === 0 ? 0.55 : 0.34}
              />
            </mesh>
          ))}

          {/* Interconnected Metallic Architectural Nodes */}
          {nodes.map((pos, idx) => (
            <mesh key={idx} position={pos}>
              <octahedronGeometry args={[idx % 4 === 0 ? 0.068 : 0.045, 0]} />
              <meshStandardMaterial
                color={idx % 5 === 0 ? '#4E9DFF' : '#E6CFA0'}
                metalness={0.92}
                roughness={0.2}
                emissive={idx % 5 === 0 ? '#4E9DFF' : '#D6B779'}
                emissiveIntensity={0.65}
              />
            </mesh>
          ))}

          {/* Traveling Pulse Beads */}
          <group ref={pulsesRef}>
            {Array.from({ length: 12 }).map((_, i) => (
              <mesh key={i}>
                <sphereGeometry args={[0.028, 10, 10]} />
                <meshBasicMaterial color={i % 3 === 0 ? '#4E9DFF' : '#F3E4C3'} />
              </mesh>
            ))}
          </group>
        </Float>
      </group>

      {/* Volumetric Data Dust Particles */}
      <points geometry={particleGeometry}>
        <shaderMaterial
          vertexShader={PARTICLE_VERTEX_SHADER}
          fragmentShader={PARTICLE_FRAGMENT_SHADER}
          uniforms={particleUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </>
  );
}

/* ---------------- Fallback Static Architecture ---------------- */

function CoreFallback() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-obsidian"
    >
      <div
        className="absolute right-[10%] top-[18%] h-[520px] w-[520px] rounded-full opacity-40 blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, rgba(214,183,121,0.28) 0%, rgba(78,157,255,0.14) 52%, transparent 72%)',
        }}
      />
      <div className="architectural-grid absolute inset-0 opacity-60" />
    </div>
  );
}

export default function IntelligenceCoreCanvas() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return (
    <CanvasErrorBoundary fallback={<CoreFallback />}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0.15, 7.6], fov: 44 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
          }}
        >
          <IntelligenceCoreScene reducedMotion={reducedMotion} />
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  );
}

export function MatrixFallbackNote() {
  return (
    <Html center>
      <span className="font-mono text-[10px] tracking-widest text-platinum/60">MATRIX</span>
    </Html>
  );
}
