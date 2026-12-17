import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

/** Incoming attacks travel toward the mark and are stopped at its shield. */
export default function HeroCanvas({ target }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    let w, h, cx, cy, radius, raf = 0, last = 0, visible = true;

    const spawn = (p = {}) => Object.assign(p, {
      a: Math.random() * Math.PI * 2,
      d: 1.25 + Math.random() * 1.6, // distance from the shield, in shield radii
      v: 0.22 + Math.random() * 0.3,
      hit: 0,
    });
    const attacks = Array.from({ length: 34 }, () => spawn());

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const box = canvas.getBoundingClientRect();
      const t = target.current.getBoundingClientRect();
      w = box.width; h = box.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cx = t.left - box.left + t.width / 2;
      cy = t.top - box.top + t.height / 2;
      radius = t.width * 0.54;
      draw(0);
    };

    const point = (a, d) => [cx + Math.cos(a) * radius * d, cy + Math.sin(a) * radius * d];

    function draw(dt) {
      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(127,176,255,.28)';
      ctx.beginPath(); ctx.arc(cx, cy, radius, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = 'rgba(127,176,255,.1)';
      ctx.beginPath(); ctx.arc(cx, cy, radius * 1.35, 0, Math.PI * 2); ctx.stroke();

      for (const p of attacks) {
        if (p.hit > 0) {
          p.hit -= dt * 1.8;
          if (p.hit <= 0) spawn(p);
          else {
            ctx.strokeStyle = `rgba(0,102,255,${p.hit})`;
            ctx.lineWidth = 4;
            ctx.beginPath(); ctx.arc(cx, cy, radius, p.a - 0.14, p.a + 0.14); ctx.stroke();
          }
          continue;
        }
        p.d -= p.v * dt;
        if (p.d <= 1) { p.d = 1; p.hit = 1; }
        const [x, y] = point(p.a, p.d);
        const [tx, ty] = point(p.a, p.d + 0.22);
        const trail = ctx.createLinearGradient(x, y, tx, ty);
        trail.addColorStop(0, 'rgba(190,215,255,.9)');
        trail.addColorStop(1, 'rgba(0,102,255,0)');
        ctx.strokeStyle = trail;
        ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(tx, ty); ctx.stroke();
      }
    }

    const loop = (now) => {
      draw(Math.min((now - last) / 1000, 0.05));
      last = now;
      raf = requestAnimationFrame(loop);
    };
    const run = () => {
      cancelAnimationFrame(raf);
      if (reduce || !visible) return;
      last = performance.now();
      raf = requestAnimationFrame(loop);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    ro.observe(target.current);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; run(); });
    io.observe(canvas);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }, [reduce, target]);

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 h-full w-full" />;
}
