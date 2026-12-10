import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiArrowDown } from 'react-icons/fi';
import { site } from '../../data/site';
import BackgroundGlow from '../ui/BackgroundGlow';
import Button from '../ui/Button';
import ScrambleText from '../ui/ScrambleText';

const fade = (delay) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
});

function RotatingPromise({ items }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % items.length), 2800);
    return () => clearInterval(t);
  }, [items.length]);

  return (
    <span className="relative inline-grid h-[1.3em] overflow-hidden align-bottom" aria-live="off">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={items[i]}
          className="text-gradient col-start-1 row-start-1 whitespace-nowrap"
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          {items[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export default function Hero({ ready }) {
  return (
    <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden pt-28">
      <BackgroundGlow />
      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.25fr_0.75fr]">
        <div>
          <motion.p {...fade(0.1)} className="mb-7 flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-mist">
            <span className="h-px w-10 rounded-full bg-signal" aria-hidden="true" />
            Technology / Cybersecurity / GRC
          </motion.p>

          <h1 className="font-display text-[clamp(3.25rem,8vw,7.25rem)] font-bold leading-[0.86] tracking-[-0.045em]">
            <ScrambleText text="Offensive minds." start={ready} className="block" />
            <ScrambleText text="Safer tomorrows." start={ready} delay={450} className="block text-white/40" />
          </h1>

          <motion.p {...fade(0.5)} className="mt-9 max-w-xl text-lg leading-relaxed sm:text-xl">
            We help teams across {site.markets} <RotatingPromise items={site.rotatingPromises} />
          </motion.p>

          <motion.div {...fade(0.65)} className="mt-9 flex flex-wrap gap-4">
            <Button href="#contact">Talk to our team</Button>
            <Button href="#projects" variant="ghost">Explore capabilities</Button>
          </motion.div>
        </div>

        <motion.aside {...fade(0.75)} className="hidden lg:block" aria-label="Threat posture summary">
          <div className="corner-cuts hud-grid relative aspect-square max-w-[420px] border border-signal/15 bg-ink-900/70 p-5 backdrop-blur-xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4 text-[10px] uppercase tracking-[0.22em]">
              <span>Threat position</span>
              <span className="flex items-center gap-2 text-alert"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-alert" />Live</span>
            </div>
            <div className="relative mt-5 grid aspect-square place-items-center overflow-hidden rounded-full border border-white/[0.08]">
              <div className="absolute inset-[14%] rounded-full border border-signal/20" />
              <div className="absolute inset-[28%] rounded-full border border-pulse/25" />
              <motion.div
                className="absolute left-1/2 top-1/2 h-px w-[43%] origin-left bg-gradient-to-r from-signal to-transparent"
                animate={{ rotate: [0, 360] }}
                transition={{ repeat: Infinity, duration: 7, ease: 'linear' }}
              />
              <span className="absolute left-[18%] top-[28%] h-2 w-2 rounded-full bg-alert shadow-[0_0_18px_rgba(255,181,71,.9)]" />
              <span className="absolute right-[22%] top-[58%] h-1.5 w-1.5 rounded-full bg-signal shadow-[0_0_18px_rgba(91,231,255,.9)]" />
              <div className="grid h-20 w-20 place-items-center rounded-full border border-white/10 bg-ink-950/90 text-center">
                <div><strong className="block font-display text-2xl text-white">360°</strong><span className="text-[9px] tracking-[0.18em] text-mist">Coverage</span></div>
              </div>
            </div>
            <div className="absolute bottom-5 left-5 right-5 grid grid-cols-3 gap-px bg-white/10 text-[9px] uppercase tracking-wider">
              {['Build', 'Defend', 'Govern'].map((label, i) => (
                <div key={label} className="bg-ink-950/95 px-3 py-2.5 text-center"><span className="mr-1 text-signal">0{i + 1}</span>{label}</div>
              ))}
            </div>
          </div>
        </motion.aside>
      </div>

      <a
        href="#about"
        aria-label="Scroll to about section"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-mist transition hover:text-signal sm:block"
      >
        <motion.span className="block" animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
          <FiArrowDown size={22} />
        </motion.span>
      </a>
    </section>
  );
}
