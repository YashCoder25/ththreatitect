import { useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { solutions } from '../../data/solutions';
import Mark from '../layout/Mark';
import Button from '../ui/Button';

const nodes = solutions.filter((s) => !s.planned);
const pos = (i) => {
  const a = (i / nodes.length) * Math.PI * 2 - Math.PI / 2;
  return [50 + Math.cos(a) * 39, 50 + Math.sin(a) * 39];
};

/** Interactive map of the security domains around the Threatitect mark. */
export default function SecurityMap() {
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
          <polygon points={nodes.map((_, i) => pos(i).join()).join(' ')} stroke="#C5D0DE" strokeWidth=".4" />
          {nodes.map((n, i) => {
            const [x, y] = pos(i);
            const line = { x1: x, y1: y, x2: 50, y2: 50 };
            return (
              <g key={n.title}>
                <line {...line} stroke={active === i ? '#0066FF' : '#C5D0DE'} strokeWidth=".4" />
                <line {...line} className="packet" pathLength="100" stroke="#0066FF" strokeWidth=".9" style={{ animationDelay: `${-i * 0.6}s` }} />
              </g>
            );
          })}
        </svg>
        <Mark className="absolute left-1/2 top-1/2 w-1/5 -translate-x-1/2 -translate-y-1/2 sm:w-1/4" />
        {nodes.map(({ title, icon: Icon }, i) => (
          <Button key={title} type="button" variant="control" size="none" aria-label={title} aria-pressed={active === i}
            onClick={() => setActive(i)} onPointerEnter={() => setActive(i)} onFocus={() => setActive(i)}
            style={{ left: `${pos(i)[0]}%`, top: `${pos(i)[1]}%` }}
            className="absolute grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-xl border border-navy/15 bg-snow text-navy transition aria-pressed:border-cobalt aria-pressed:text-cobalt sm:h-12 sm:w-12">
            <Icon aria-hidden="true" />
          </Button>
        ))}
      </motion.div>
      <p aria-live="polite" className="mx-auto mt-4 min-h-[4.5rem] max-w-md text-center text-sm sm:min-h-[5rem]">
        <strong className="block text-navy">{nodes[active].title}</strong>{nodes[active].text}
      </p>
    </div>
  );
}

