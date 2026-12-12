import { useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { solutions } from '../../data/solutions';
import { site } from '../../data/site';
import logo from '../../assets/logo.svg';
import Button from '../ui/Button';

const nodes = solutions.filter((s) => !s.planned);
const pos = (i) => {
  const a = (i / nodes.length) * Math.PI * 2 - Math.PI / 2;
  return [50 + Math.cos(a) * 39, 50 + Math.sin(a) * 39];
};

/** Interactive map of the security domains around the Threatitect mark. */
function SecurityMap() {
  const [active, setActive] = useState(0);
  const rx = useSpring(useMotionValue(0));
  const ry = useSpring(useMotionValue(0));
  const tilt = (e) => {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 10);
    rx.set((0.5 - (e.clientY - r.top) / r.height) * 10);
  };
  return (
    <div>
      <motion.div onPointerMove={tilt} onPointerLeave={() => { rx.set(0); ry.set(0); }}
        style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }} className="relative mx-auto aspect-square w-full max-w-md">
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" fill="none" aria-hidden="true">
          <polygon points={nodes.map((_, i) => pos(i).join()).join(' ')} stroke="#1C2A33" strokeWidth=".4" />
          {nodes.map((n, i) => {
            const [x, y] = pos(i);
            const line = { x1: x, y1: y, x2: 50, y2: 50 };
            return (
              <g key={n.title}>
                <line {...line} stroke={active === i ? '#26D7F5' : '#1C2A33'} strokeWidth=".4" />
                <line {...line} className="packet" pathLength="100" stroke="#26D7F5" strokeWidth=".9" style={{ animationDelay: `${-i * 0.6}s` }} />
              </g>
            );
          })}
        </svg>
        <img src={logo} alt="" className="absolute left-1/2 top-1/2 w-1/4 -translate-x-1/2 -translate-y-1/2" />
        {nodes.map(({ title, icon: Icon }, i) => (
          <button key={title} type="button" aria-label={title} aria-pressed={active === i}
            onClick={() => setActive(i)} onPointerEnter={() => setActive(i)} onFocus={() => setActive(i)}
            style={{ left: `${pos(i)[0]}%`, top: `${pos(i)[1]}%` }}
            className="absolute grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-xl border border-ink-700 bg-ink-900 text-white transition aria-pressed:border-signal aria-pressed:text-signal">
            <Icon aria-hidden="true" />
          </button>
        ))}
      </motion.div>
      <p aria-live="polite" className="mx-auto mt-4 min-h-[5rem] max-w-md text-center text-sm">
        <strong className="block text-white">{nodes[active].title}</strong>{nodes[active].text}
      </p>
    </div>
  );
}

export default function Hero({ ready }) {
  return (
    <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden pb-16 pt-28">
      <div aria-hidden="true" className="grid-bg absolute inset-0" />
      <motion.div className="container-x relative grid items-center gap-12 lg:grid-cols-[1.1fr_.9fr]"
        initial={{ opacity: 0, y: 16 }} animate={ready ? { opacity: 1, y: 0 } : undefined} transition={{ duration: 0.7 }}>
        <div>
          <h1 className="text-4xl font-bold leading-[1.1] tracking-tight sm:text-6xl">
            <span className="block">Build Security.</span><span className="block">Understand Risk.</span><span className="block">Stay Ahead.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed">Threatitect brings cybersecurity, threat intelligence, and GRC together to help organizations understand threats, manage risks, and build stronger security strategies.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="#features">Explore Platform</Button>
            <Button href="#solutions" variant="ghost">Discover Solutions</Button>
          </div>
          <p className="mt-10 text-sm text-white">{site.tagline}</p>
        </div>
        <SecurityMap />
      </motion.div>
    </section>
  );
}
