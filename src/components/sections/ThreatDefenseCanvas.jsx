import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

const stageConfigs = [
  { angleOffset: 0.2, speedScale: 1.0, burstColor: '0, 102, 255', vectorLabel: 'SMTP / Credential Lure' },
  { angleOffset: 1.4, speedScale: 1.25, burstColor: '127, 176, 255', vectorLabel: 'Auth / 02:14 UTC Anomaly' },
  { angleOffset: 2.6, speedScale: 1.45, burstColor: '0, 102, 255', vectorLabel: 'Lateral SMB / Encryption' },
  { angleOffset: 4.1, speedScale: 1.1, burstColor: '127, 176, 255', vectorLabel: 'Darkweb Exfil Signal' },
];

/** Tactical cybersecurity perimeter canvas: incoming attack vectors intercepted at the shield perimeter. */
export default function ThreatDefenseCanvas({ stage = 0, target }) {
  const ref = useRef(null);
  const stageRef = useRef(stage);
  const reduce = useReducedMotion();

  useEffect(() => {
    stageRef.current = stage;
  }, [stage]);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let cx = 0;
    let cy = 0;
    let radius = 64;
    let raf = 0;
    let last = 0;
    let visible = true;
    let sweep = 0;

    const isNarrow = window.innerWidth < 640;
    const count = isNarrow ? 16 : 28;

    const spawn = (p = {}) => {
      const cfg = stageConfigs[stageRef.current] || stageConfigs[0];
      return Object.assign(p, {
        a: cfg.angleOffset + (Math.random() - 0.5) * Math.PI * 1.45,
        d: 1.55 + Math.random() * 1.85,
        v: (0.28 + Math.random() * 0.34) * cfg.speedScale,
        hit: 0,
      });
    };

    const attacks = Array.from({ length: count }, () => spawn());
    const nodes = Array.from({ length: 8 }, (_, i) => ({
      a: (i / 8) * Math.PI * 2,
      r: 1.65 + (i % 2) * 0.35,
    }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const box = canvas.getBoundingClientRect();
      const t = target?.current?.getBoundingClientRect();
      w = box.width;
      h = box.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (t && t.width > 0) {
        cx = t.left - box.left + t.width / 2;
        cy = t.top - box.top + t.height / 2;
        radius = Math.max(44, Math.max(t.width, t.height) * 0.56);
      } else {
        cx = w / 2;
        cy = h / 2;
        radius = Math.min(w, h) * 0.16;
      }
      draw(0);
    };

    const point = (a, d) => [cx + Math.cos(a) * radius * d, cy + Math.sin(a) * radius * d];

    function draw(dt) {
      ctx.clearRect(0, 0, w, h);
      const cfg = stageConfigs[stageRef.current] || stageConfigs[0];
      sweep = (sweep + dt * 0.85) % (Math.PI * 2);

      // Fit outer concentric rings neatly inside the canvas on narrow mobile cards
      const maxOuter = Math.max(radius * 1.45, Math.min(w, h) * 0.47);
      const outerMult = Math.min(2.4, maxOuter / radius);
      const ringMults = [
        1,
        1 + (outerMult - 1) * 0.3,
        1 + (outerMult - 1) * 0.65,
        outerMult,
      ];

      // Concentric perimeter rings
      ringMults.forEach((mult, idx) => {
        ctx.lineWidth = idx === 0 ? 1.4 : 1;
        ctx.strokeStyle = idx === 0 ? 'rgba(0, 102, 255, 0.55)' : `rgba(127, 176, 255, ${0.18 - idx * 0.03})`;
        ctx.beginPath();
        ctx.arc(cx, cy, radius * mult, 0, Math.PI * 2);
        ctx.stroke();
      });

      // Radar sweep wedge
      if (!reduce) {
        const grad = ctx.createRadialGradient(cx, cy, radius * 0.2, cx, cy, radius * outerMult);
        grad.addColorStop(0, 'rgba(0, 102, 255, 0.22)');
        grad.addColorStop(1, 'rgba(0, 102, 255, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, radius * outerMult, sweep - 0.38, sweep);
        ctx.closePath();
        ctx.fill();
      }

      // Outer monitored sensor nodes
      nodes.forEach((n, idx) => {
        const nodeDist = Math.min(n.r, outerMult * 0.94);
        const [nx, ny] = point(n.a + sweep * 0.08, nodeDist);
        ctx.strokeStyle = 'rgba(127, 176, 255, 0.14)';
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(n.a + sweep * 0.08) * radius, cy + Math.sin(n.a + sweep * 0.08) * radius);
        ctx.lineTo(nx, ny);
        ctx.stroke();

        ctx.fillStyle = idx % 2 === stageRef.current % 2 ? '#0066FF' : 'rgba(127, 176, 255, 0.75)';
        ctx.beginPath();
        ctx.arc(nx, ny, 2.5, 0, Math.PI * 2);
        ctx.fill();
      });

      // Incoming threat packets & perimeter interceptions
      for (const p of attacks) {
        if (p.hit > 0) {
          p.hit -= dt * 1.9;
          if (p.hit <= 0) {
            spawn(p);
          } else {
            ctx.strokeStyle = `rgba(${cfg.burstColor}, ${p.hit})`;
            ctx.lineWidth = 3.5;
            ctx.beginPath();
            ctx.arc(cx, cy, radius, p.a - 0.16, p.a + 0.16);
            ctx.stroke();

            const [hx, hy] = point(p.a, 1);
            ctx.fillStyle = `rgba(255, 255, 255, ${p.hit * 0.9})`;
            ctx.beginPath();
            ctx.arc(hx, hy, 2.4 * p.hit + 1, 0, Math.PI * 2);
            ctx.fill();
          }
          continue;
        }

        p.d -= p.v * dt;
        if (p.d <= 1) {
          p.d = 1;
          p.hit = 1;
        }
        const [x, y] = point(p.a, p.d);
        const [tx, ty] = point(p.a, p.d + 0.28);
        const trail = ctx.createLinearGradient(x, y, tx, ty);
        trail.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
        trail.addColorStop(0.45, 'rgba(127, 176, 255, 0.75)');
        trail.addColorStop(1, 'rgba(0, 102, 255, 0)');
        ctx.strokeStyle = trail;
        ctx.lineWidth = 1.7;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(tx, ty);
        ctx.stroke();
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
    if (target?.current) ro.observe(target.current);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      run();
    });
    io.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [reduce, target]);

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 h-full w-full" />;
}
