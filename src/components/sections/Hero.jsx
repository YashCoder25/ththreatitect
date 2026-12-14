import { useRef } from 'react';
import { motion } from 'framer-motion';
import { FiPlay } from 'react-icons/fi';
import { site } from '../../data/site';
import { pillars } from '../../data/pillars';
import { markPaths } from '../layout/Mark';
import Button from '../ui/Button';
import HeroCanvas from './HeroCanvas';

const lines = ['Build security.', 'Understand risk.', 'Stay ahead.'];
const ease = [0.16, 1, 0.3, 1];
const from = [{ x: -260, y: 0 }, { x: 0, y: 220 }, { x: 160, y: -200 }]; // where each piece of the mark flies in from

/** Cinematic opening: the frame opens, the mark assembles, the headline rises. */
export default function Hero({ ready }) {
  const shield = useRef(null);
  const state = ready ? 'show' : 'hide';

  return (
    <section id="top" className="on-navy relative flex min-h-[100svh] flex-col overflow-hidden bg-navy-950 text-snow/80">
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_72%_42%,#12427c_0%,#0A2540_35%,#051629_75%)]" />
      <div aria-hidden="true" className="hero-floor absolute -inset-x-1/2 bottom-0 h-1/2" />
      <HeroCanvas target={shield} />

      <div className="container-x relative grid flex-1 content-center items-center gap-6 pb-12 pt-28 lg:grid-cols-[1.15fr_.85fr] lg:gap-12">
        <motion.div initial="hide" animate={state} transition={{ staggerChildren: 0.18, delayChildren: 0.7 }}>
          <h1 className="text-[clamp(2.25rem,4.8vw,4rem)] font-bold leading-[1.08] tracking-tight">
            {lines.map((line) => (
              <span key={line} className="block overflow-hidden pb-1">
                <motion.span className="block" variants={{ hide: { y: '110%' }, show: { y: 0, transition: { duration: 1, ease } } }}>{line}</motion.span>
              </span>
            ))}
          </h1>
          <motion.div variants={{ hide: { opacity: 0 }, show: { opacity: 1, transition: { duration: 1 } } }}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed">
              Threatitect brings cybersecurity, threat intelligence and GRC together, so you can understand threats, manage risk and build a stronger security strategy.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="#film"><FiPlay aria-hidden="true" /> Watch the threat film</Button>
              <Button href="#solutions" variant="onDark">Discover solutions</Button>
            </div>
          </motion.div>
        </motion.div>

        <div ref={shield} className="relative order-first mx-auto grid aspect-square w-52 place-items-center sm:w-72 lg:order-none lg:w-full lg:max-w-[24rem]">
          <div className="relative w-[68%] overflow-hidden">
            <svg viewBox="414 14 849 452" role="img" aria-label="Threatitect logo" className="w-full overflow-visible drop-shadow-[0_0_30px_rgba(0,102,255,0.55)]">
              {markPaths.map((d, i) => (
                <motion.path key={d} d={d} fill={i === 2 ? '#0066FF' : '#FFFFFF'}
                  initial={{ opacity: 0, ...from[i] }}
                  animate={ready ? { opacity: 1, x: 0, y: 0 } : undefined}
                  transition={{ duration: 1.4, delay: 0.3 + i * 0.22, ease }} />
              ))}
            </svg>
            <span aria-hidden="true" className="sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[120%] bg-gradient-to-r from-transparent via-snow/30 to-transparent" />
          </div>
        </div>
      </div>

      <div className="relative border-t border-snow/15">
        <ul className="container-x grid gap-3 py-5 sm:grid-cols-3">
          {pillars.map(({ id, title, promise }) => (
            <li key={id}><strong className="block font-display text-snow">{title}</strong><span className="text-sm text-sky">{promise}</span></li>
          ))}
        </ul>
      </div>
      <p className="sr-only">{site.tagline}</p>

      {/* Letterbox bars that open like a film frame */}
      {['top-0 origin-top', 'bottom-0 origin-bottom'].map((edge) => (
        <motion.div key={edge} aria-hidden="true" className={`pointer-events-none absolute inset-x-0 z-10 h-1/2 bg-navy-950 ${edge}`}
          initial={{ scaleY: 1 }} animate={ready ? { scaleY: 0 } : undefined} transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }} />
      ))}
    </section>
  );
}
