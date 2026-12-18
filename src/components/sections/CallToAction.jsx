import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import useMediaQuery from '../../hooks/useMediaQuery';
import Button from '../ui/Button';
import Reveal from '../ui/Reveal';

function CyberHorizonCanvas() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const isMobile = useMediaQuery('(max-width: 767px)');

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let raf = 0;
    let last = 0;
    let visible = true;
    const count = isMobile ? 22 : 48;

    const nodes = Array.from({ length: count }, () => ({
      x: Math.random(),
      y: Math.random(),
      vy: 0.02 + Math.random() * 0.045,
      vx: (Math.random() - 0.5) * 0.015,
      r: 1 + Math.random() * 1.8,
      alpha: 0.25 + Math.random() * 0.65,
    }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const box = canvas.getBoundingClientRect();
      w = box.width;
      h = box.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(0);
    };

    function draw(dt) {
      ctx.clearRect(0, 0, w, h);

      // Subtle rising cyber telemetry nodes & connecting lines
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.y -= n.vy * dt;
        n.x += n.vx * dt;
        if (n.y < -0.05) {
          n.y = 1.05;
          n.x = Math.random();
        }
        if (n.x < 0 || n.x > 1) n.vx *= -1;

        const px = n.x * w;
        const py = n.y * h;

        if (!isMobile) {
          for (let j = i + 1; j < nodes.length; j++) {
            const m = nodes[j];
            const dx = (n.x - m.x) * w;
            const dy = (n.y - m.y) * h;
            const dist = Math.hypot(dx, dy);
            if (dist < 130) {
              ctx.strokeStyle = `rgba(0, 102, 255, ${(1 - dist / 130) * 0.24})`;
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(px, py);
              ctx.lineTo(m.x * w, m.y * h);
              ctx.stroke();
            }
          }
        }

        ctx.fillStyle = `rgba(127, 176, 255, ${n.alpha})`;
        ctx.beginPath();
        ctx.arc(px, py, n.r, 0, Math.PI * 2);
        ctx.fill();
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
  }, [reduce, isMobile]);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />;
}

export default function CallToAction() {
  return (
    <section aria-labelledby="cta-heading" className="on-navy relative overflow-hidden bg-navy-950 py-20 text-snow/80 sm:py-36">
      <div className="cyber-grid-dark pointer-events-none absolute inset-0 opacity-45" />
      <CyberHorizonCanvas />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_62%_50%_at_50%_50%,rgba(0,102,255,0.22),transparent_72%)]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-b from-navy-950 via-transparent to-navy-950" />

      <Reveal className="container-x relative text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-snow/15 bg-snow/[0.06] px-4 py-1.5 font-mono text-xs font-medium tracking-wide text-sky backdrop-blur-md">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-cobalt" />
          Global Security Partner
        </span>
        <h2 id="cta-heading" className="mx-auto mt-6 max-w-3xl text-3xl font-bold tracking-[-0.03em] sm:text-5xl">
          Your security journey <span className="font-serif font-normal italic text-sky">starts here.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-lg text-base text-snow/80 sm:text-lg">
          Build a stronger security foundation across engineering, offensive defence, and compliance with Threatitect.
        </p>
        <div className="mx-auto mt-8 flex max-w-md flex-col justify-center gap-3 sm:mt-9 sm:max-w-none sm:flex-row sm:gap-4">
          <Button href="#contact" variant="light" className="w-full sm:w-auto">Talk to us</Button>
          <Button href="#solutions" variant="glass" className="w-full sm:w-auto">
            See solutions <FiArrowRight aria-hidden="true" />
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
