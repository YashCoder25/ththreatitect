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
      <div className="container-x relative">
        <motion.p {...fade(0.1)} className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-1.5 text-sm">
          <span className="h-2 w-2 animate-pulse rounded-full bg-alert" aria-hidden="true" />
          Technology, Cybersecurity and GRC under one roof
        </motion.p>

        <h1 className="font-display text-[clamp(3rem,11vw,8.5rem)] font-bold leading-[0.92] tracking-[-0.03em]">
          <ScrambleText text="Offensive minds." start={ready} className="block" />
          <ScrambleText text="Safer tomorrows." start={ready} delay={450} className="block text-white/40" />
        </h1>

        <motion.p {...fade(0.5)} className="mt-8 max-w-xl text-lg leading-relaxed sm:text-xl">
          We help teams across {site.markets} <RotatingPromise items={site.rotatingPromises} />
        </motion.p>

        <motion.div {...fade(0.65)} className="mt-10 flex flex-wrap gap-4">
          <Button href="#contact">Talk to our team</Button>
          <Button href="#projects" variant="ghost">See our services</Button>
        </motion.div>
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
