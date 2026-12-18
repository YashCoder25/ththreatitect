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
  ['Global Reach', 'India · Worldwide'],
  ['Active Defense', '24/7 Managed SOC'],
  ['Compliance', 'ISO 27001, SOC 2 readiness'],
];

/** Full-screen 3D world cybersecurity scene with India primary hub and global coverage. */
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

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-b from-navy-950/70 via-navy-950/15 to-navy-950" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_50%_52%,rgba(5,22,41,0.68),transparent)]" />

      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="container-x pointer-events-none relative flex flex-1 flex-col items-center justify-center pb-8 pt-24 text-center sm:pb-12 sm:pt-28"
      >
        <motion.div initial="hide" animate={ready ? 'show' : 'hide'} transition={{ staggerChildren: 0.14, delayChildren: 0.12 }} className="flex w-full flex-col items-center">
          <motion.p variants={fade} className="inline-flex items-center gap-2 rounded-full border border-snow/20 bg-navy/70 px-3.5 py-1.5 text-xs text-snow backdrop-blur-md sm:gap-2.5 sm:px-4 sm:text-sm">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-cobalt shadow-[0_0_12px_3px_rgba(0,102,255,0.9)]" />
            {site.tagline}
          </motion.p>

          <h1 className="mt-6 text-[clamp(2.2rem,7vw,5.6rem)] font-bold leading-[1.04] tracking-[-0.035em] sm:mt-8">
            {lines.map(({ text, className = '' }) => (
              <span key={text} className="block overflow-hidden px-1 pb-[0.12em] sm:px-2">
                <motion.span variants={rise} className={`block ${className}`}>{text}</motion.span>
              </span>
            ))}
          </h1>

          <motion.p variants={fade} className="mt-5 max-w-xl text-base leading-relaxed text-snow/80 [text-shadow:0_2px_18px_rgba(5,22,41,0.95)] sm:mt-7 sm:text-lg">
            Threatitect brings engineering, offensive security, threat intelligence, and GRC together — protecting enterprises from India to global markets.
          </motion.p>

          <motion.div variants={fade} className="mt-7 flex w-full max-w-md flex-col justify-center gap-3 sm:mt-9 sm:max-w-none sm:flex-row sm:gap-4">
            <Button href="#threats" variant="light" className="pointer-events-auto w-full sm:w-auto">
              <FiShield aria-hidden="true" /> Explore threat defense
            </Button>
            <Button href="#solutions" variant="glass" className="pointer-events-auto w-full sm:w-auto">
              Discover solutions <FiArrowRight aria-hidden="true" />
            </Button>
          </motion.div>

          <motion.dl variants={fade} className="mt-8 grid w-full max-w-2xl grid-cols-1 gap-2.5 min-[420px]:grid-cols-3 sm:mt-11 sm:gap-4">
            {telemetry.map(([label, value]) => (
              <div key={label} className="rounded-2xl border border-snow/15 bg-navy/65 px-4 py-2.5 text-center backdrop-blur-md sm:px-5 sm:py-3 sm:text-left">
                <dt className="text-xs font-medium uppercase tracking-[0.12em] text-sky">{label}</dt>
                <dd className="mt-0.5 font-display text-xs font-semibold text-snow sm:text-sm">{value}</dd>
              </div>
            ))}
          </motion.dl>

          {!reduce && (
            <motion.p variants={fade} aria-hidden="true" className="mt-5 text-xs text-snow/60">
              Drag the globe to rotate it in any direction
            </motion.p>
          )}
        </motion.div>
      </motion.div>

      <Marquee items={['VAPT', '24/7 SOC monitoring', 'Darkweb intelligence', 'Secure development', 'ISO 27001', 'SOC 2 readiness', 'Virtual CISO']} />
    </section>
  );
}
