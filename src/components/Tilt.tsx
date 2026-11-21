import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import type { ReactNode } from 'react';

/** A card that tilts toward the pointer in 3D with a soft moving glare. Flat on touch devices. */
export default function Tilt({ children, className = '' }: { children: ReactNode; className?: string }) {
  const x = useMotionValue(0.5), y = useMotionValue(0.5);
  const rx = useSpring(useTransform(y, [0, 1], [5, -5]), { stiffness: 160, damping: 18 });
  const ry = useSpring(useTransform(x, [0, 1], [-6, 6]), { stiffness: 160, damping: 18 });
  const glare = useTransform([x, y], ([gx, gy]: number[]) => `radial-gradient(600px circle at ${gx * 100}% ${gy * 100}%, rgba(245,196,80,0.10), transparent 40%)`);
  return (
    <motion.div
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1200 }}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left) / r.width); y.set((e.clientY - r.top) / r.height);
      }}
      onPointerLeave={() => { x.set(0.5); y.set(0.5); }}
      className={`relative ${className}`}
    >
      {children}
      <motion.div aria-hidden className="pointer-events-none absolute inset-0 rounded-2xl" style={{ background: glare }} />
    </motion.div>
  );
}
