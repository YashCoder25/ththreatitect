import { Suspense, lazy, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { FiArrowRight, FiShield } from 'react-icons/fi';
import { site } from '../../data/site';
import Button from '../ui/Button';
import Marquee from '../ui/Marquee';

const HeroScene3D = lazy(() => import('./HeroScene3D'));

const lines = [
  { text: 'Build security.' },
  { text: 'Understand risk.', className: 'font-serif font-normal italic text-sky' },
  { text: 'Stay ahead.' },
];
const ease = [0.16, 1, 0.3, 1];
const rise = { hide: { y: '105%', opacity: 0 }, show: { y: 0, opacity: 1, transition: { duration: 0.95, ease } } };
const fade = { hide: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.75, ease } } };

const telemetry = [
  ['Active Defense', '24/7 SOC'],
  ['Assessment', 'Offensive VAPT'],
  ['Compliance', 'ISO 27001 · SOC 2'],
];

/** Full-screen 3D cybersecurity hero scene with orchestrated Framer Motion reveal and scroll parallax. */
export default function Hero({ ready }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const sceneScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 84]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);

  return (
    <section ref={ref} id="top" className="on-navy relative flex min-h-[100svh] flex-col overflow-hidden bg-navy-950 text-snow/80">
      <motion.div style={{ scale: sceneScale }} className="absolute inset-0">
        {reduce ? (
          <div aria-hidden="true" className="cyber-grid-dark absolute inset-0 bg-navy-950 opacity-55" />
        ) : (
          <Suspense fallback={<div aria-hidden="true" className="cyber-grid-dark absolute inset-0 bg-navy-950 opacity-45" />}>
            <HeroScene3D />
          </Suspense>
        )}
      </motion.div>

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-b from-navy-950/75 via-navy-950/15 to-navy-950" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_50%_52%,rgba(5,22,41,0.72),transparent)]" />

      <motion.div style={{ y: textY, opacity: textOpacity }} className="container-x relative flex flex-1 flex-col items-center justify-center pb-14 pt-32 text-center">
        <motion.div initial="hide" animate={ready ? 'show' : 'hide'} transition={{ staggerChildren: 0.14, delayChildren: 0.12 }} className="flex flex-col items-center">
          <motion.p variants={fade} className="inline-flex items-center gap-2.5 rounded-full border border-snow/20 bg-navy/70 px-4 py-1.5 text-sm text-snow backdrop-blur-md">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-cobalt shadow-[0_0_12px_3px_rgba(0,102,255,0.9)]" />
            {site.tagline}
          </motion.p>

          <h1 className="mt-8 text-[clamp(2.75rem,7.4vw,6rem)] font-bold leading-[1.04] tracking-[-0.035em]">
            {lines.map(({ text, className = '' }) => (
              <span key={text} className="block overflow-hidden px-2 pb-[0.12em]">
                <motion.span variants={rise} className={`block ${className}`}>{text}</motion.span>
              </span>
            ))}
          </h1>

          <motion.p variants={fade} className="mt-7 max-w-xl text-lg leading-relaxed text-snow/90 [text-shadow:0_2px_18px_rgba(5,22,41,0.95)]">
            Threatitect brings engineering, offensive security, threat intelligence, and GRC together — helping enterprises spot threats early, govern risk, and ship with confidence.
          </motion.p>

          <motion.div variants={fade} className="mt-9 flex flex-wrap justify-center gap-4">
            <Button href="#threats" variant="light">
              <FiShield aria-hidden="true" /> Explore threat defense
            </Button>
            <Button href="#solutions" variant="glass">
              Discover solutions <FiArrowRight aria-hidden="true" />
            </Button>
          </motion.div>

          <motion.dl variants={fade} className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
            {telemetry.map(([label, value]) => (
              <div key={label} className="rounded-2xl border border-snow/15 bg-navy/60 px-5 py-3 text-left backdrop-blur-md">
                <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-sky">{label}</dt>
                <dd className="mt-0.5 font-display text-sm font-semibold text-snow">{value}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>
      </motion.div>

      <Marquee items={['VAPT', '24/7 SOC monitoring', 'Darkweb intelligence', 'Secure development', 'ISO 27001', 'SOC 2 readiness', 'Virtual CISO']} />
    </section>
  );
}
