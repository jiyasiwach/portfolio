import { useEffect, useMemo, useRef, useState } from 'react';

/** A rotating 3D sphere of skill tags (CSS 3D, no WebGL). Drag to spin; pauses on hover; still for reduced motion. */
export default function SkillSphere({ tags }: { tags: string[] }) {
  const [size, setSize] = useState(360);
  const wrap = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLSpanElement | null)[]>([]);
  const rot = useRef({ x: 0.3, y: 0, vx: 0.0016, vy: 0.0042, hover: false, drag: false, px: 0, py: 0 });

  // Fibonacci points on a unit sphere, one per tag
  const base = useMemo(() => tags.map((_, i) => {
    const n = tags.length, y = 1 - (i / (n - 1)) * 2, r = Math.sqrt(1 - y * y), t = Math.PI * (3 - Math.sqrt(5)) * i;
    return [Math.cos(t) * r, y, Math.sin(t) * r] as const;
  }), [tags]);

  useEffect(() => {
    const el = wrap.current!;
    const ro = new ResizeObserver(() => setSize(Math.min(440, el.clientWidth)));
    ro.observe(el);
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    const tick = () => {
      const s = rot.current;
      if (!s.hover && !s.drag && !reduced) { s.x += s.vx; s.y += s.vy; }
      const R = size / 2 - 30, cx = Math.cos(s.x), sx = Math.sin(s.x), cy = Math.cos(s.y), sy = Math.sin(s.y);
      base.forEach(([x, y, z], i) => {
        const x1 = x * cy + z * sy, z1 = -x * sy + z * cy;
        const y2 = y * cx - z1 * sx, z2 = y * sx + z1 * cx;
        const node = items.current[i];
        if (!node) return;
        const depth = (z2 + 1) / 2; // 0 back … 1 front
        node.style.transform = `translate(-50%, -50%) translate3d(${x1 * R}px, ${y2 * R}px, 0) scale(${0.6 + depth * 0.55})`;
        node.style.opacity = String(0.25 + depth * 0.75);
        node.style.zIndex = String(Math.round(depth * 100));
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, [base, size]);

  return (
    <div
      ref={wrap}
      className="relative mx-auto w-full max-w-[440px] select-none touch-none"
      style={{ height: size }}
      onPointerEnter={() => { rot.current.hover = true; }}
      onPointerLeave={() => { rot.current.hover = false; rot.current.drag = false; }}
      onPointerDown={(e) => { Object.assign(rot.current, { drag: true, px: e.clientX, py: e.clientY }); }}
      onPointerUp={() => { rot.current.drag = false; }}
      onPointerMove={(e) => {
        const s = rot.current;
        if (!s.drag) return;
        s.y += (e.clientX - s.px) * 0.008; s.x -= (e.clientY - s.py) * 0.008; s.px = e.clientX; s.py = e.clientY;
      }}
      aria-label={`Skills: ${tags.join(', ')}`}
      role="img"
    >
      <div className="absolute inset-[18%] rounded-full bg-[radial-gradient(circle,rgba(245,196,80,0.18),transparent_70%)] blur-xl" />
      {tags.map((t, i) => (
        <span key={t} ref={(n) => { items.current[i] = n; }} className="absolute left-1/2 top-1/2 whitespace-nowrap rounded-full border border-gold-dim/50 bg-bg/70 px-2.5 py-1 font-mono text-xs text-gold shadow-[0_0_14px_rgba(245,196,80,0.15)]">
          {t}
        </span>
      ))}
    </div>
  );
}
