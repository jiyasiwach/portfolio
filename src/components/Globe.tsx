import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial, Stars } from '@react-three/drei';
import * as THREE from 'three';

/** Fibonacci sphere: N evenly spread points. */
function spherePoints(n: number, r: number): Float32Array {
  const out = new Float32Array(n * 3);
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const rad = Math.sqrt(1 - y * y);
    const theta = golden * i;
    out[i * 3] = Math.cos(theta) * rad * r;
    out[i * 3 + 1] = y * r;
    out[i * 3 + 2] = Math.sin(theta) * rad * r;
  }
  return out;
}

/** Pairs of point indices closer than `maxDist` (precomputed once). */
function linkPairs(pts: Float32Array, maxDist: number): [number, number][] {
  const pairs: [number, number][] = [];
  const n = pts.length / 3;
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      const dx = pts[i * 3] - pts[j * 3], dy = pts[i * 3 + 1] - pts[j * 3 + 1], dz = pts[i * 3 + 2] - pts[j * 3 + 2];
      if (dx * dx + dy * dy + dz * dz < maxDist * maxDist) pairs.push([i, j]);
    }
  }
  return pairs;
}

/** Signals travelling along the links, hopping node to node — the network "thinking". */
function Pulses({ pts, pairs, count }: { pts: Float32Array; pairs: [number, number][]; count: number }) {
  const ref = useRef<THREE.Points>(null!);
  const byNode = useMemo(() => {
    const m = new Map<number, [number, number][]>();
    for (const p of pairs) for (const n of p) m.set(n, [...(m.get(n) ?? []), p]);
    return m;
  }, [pairs]);
  const state = useMemo(
    () => Array.from({ length: count }, () => ({ pair: pairs[Math.floor(Math.random() * pairs.length)], t: Math.random(), speed: 0.35 + Math.random() * 0.6 })),
    [pairs, count],
  );
  const positions = useMemo(() => new Float32Array(count * 3), [count]);

  useFrame((_, dt) => {
    for (let k = 0; k < count; k++) {
      const s = state[k];
      s.t += dt * s.speed;
      if (s.t >= 1) {
        const end = s.pair[1];
        const next = byNode.get(end) ?? pairs;
        const pick = next[Math.floor(Math.random() * next.length)];
        s.pair = pick[0] === end ? pick : [pick[1], pick[0]];
        s.t = 0;
      }
      const [a, b] = s.pair;
      for (let c = 0; c < 3; c++) positions[k * 3 + c] = pts[a * 3 + c] + (pts[b * 3 + c] - pts[a * 3 + c]) * s.t;
    }
    (ref.current.geometry.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#fff1c2" size={0.09} sizeAttenuation transparent opacity={0.95} blending={THREE.AdditiveBlending} depthWrite={false} />
    </points>
  );
}

function NetworkGlobe({ small }: { small: boolean }) {
  const group = useRef<THREE.Group>(null!);
  const core = useRef<THREE.Mesh>(null!);
  const pts = useMemo(() => spherePoints(small ? 320 : 520, 2.2), [small]);
  const pairs = useMemo(() => linkPairs(pts, small ? 0.52 : 0.42), [pts, small]);
  const lineGeo = useMemo(() => {
    const segs = new Float32Array(pairs.length * 6);
    pairs.forEach(([i, j], k) => { for (let c = 0; c < 3; c++) { segs[k * 6 + c] = pts[i * 3 + c]; segs[k * 6 + 3 + c] = pts[j * 3 + c]; } });
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(segs, 3));
    return g;
  }, [pairs, pts]);
  const drag = useRef({ on: false, x: 0, vy: 0 });

  useEffect(() => {
    const d = drag.current;
    const down = (e: PointerEvent) => { if (window.scrollY < window.innerHeight * 0.8) { d.on = true; d.x = e.clientX; } };
    const move = (e: PointerEvent) => { if (d.on) { d.vy = (e.clientX - d.x) * 0.004; d.x = e.clientX; } };
    const up = () => { d.on = false; };
    window.addEventListener('pointerdown', down); window.addEventListener('pointermove', move); window.addEventListener('pointerup', up);
    return () => { window.removeEventListener('pointerdown', down); window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); };
  }, []);

  useFrame((state, dt) => {
    const d = drag.current;
    // slow spin plus drag momentum; gentle parallax toward the pointer; the core breathes
    group.current.rotation.y += dt * 0.12 + d.vy;
    d.vy *= 0.92;
    const tx = state.pointer.y * 0.35, ty = state.pointer.x * 0.4;
    group.current.rotation.x += (tx - group.current.rotation.x) * 0.04;
    group.current.position.x += ((small ? 0 : 2.4) + ty - group.current.position.x) * 0.04;
    core.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 1.6) * 0.06);
    core.current.rotation.x += dt * 0.2;
    core.current.rotation.z += dt * 0.15;
  });

  return (
    <group ref={group} position={[small ? 0 : 2.4, small ? 1.4 : 0, 0]} scale={small ? 0.75 : 0.85}>
      <Points positions={pts} stride={3}>
        <PointMaterial transparent color="#f5c450" size={0.045} sizeAttenuation depthWrite={false} opacity={0.95} />
      </Points>
      <lineSegments geometry={lineGeo}>
        <lineBasicMaterial color="#b4821e" transparent opacity={0.26} />
      </lineSegments>
      <Pulses pts={pts} pairs={pairs} count={small ? 40 : 90} />
      <mesh ref={core}>
        <icosahedronGeometry args={[0.85, 1]} />
        <meshBasicMaterial color="#f5c450" wireframe transparent opacity={0.35} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.55, 32, 32]} />
        <meshBasicMaterial color="#f5c450" transparent opacity={0.08} blending={THREE.AdditiveBlending} />
      </mesh>
      <mesh rotation={[Math.PI / 2.3, 0, 0]}>
        <torusGeometry args={[2.85, 0.006, 8, 160]} />
        <meshBasicMaterial color="#ffe9a8" transparent opacity={0.35} />
      </mesh>
      <mesh rotation={[Math.PI / 1.7, 0.6, 0]}>
        <torusGeometry args={[3.2, 0.004, 8, 160]} />
        <meshBasicMaterial color="#b4821e" transparent opacity={0.3} />
      </mesh>
    </group>
  );
}

/** Full-bleed 3D background for the hero: drag to spin, pointer parallax; still for reduced motion. */
export default function Globe() {
  const [small, setSmall] = useState(() => typeof window !== 'undefined' && window.innerWidth < 768);
  const reduced = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  useEffect(() => {
    const on = () => setSmall(window.innerWidth < 768);
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  return (
    <div className="pointer-events-none absolute inset-0">
      <Canvas camera={{ position: [0, 0, 6.5], fov: 50 }} dpr={[1, 1.8]} gl={{ antialias: true, alpha: true }} frameloop={reduced ? 'demand' : 'always'}>
        <ambientLight intensity={0.6} />
        <Stars radius={60} depth={30} count={small ? 900 : 1800} factor={3} saturation={0} fade speed={0.6} />
        <NetworkGlobe key={small ? "s" : "l"} small={small} />
      </Canvas>
    </div>
  );
}
