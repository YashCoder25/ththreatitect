import { motion } from 'framer-motion';
import ScrambleText from '../ui/ScrambleText';

export default function Loader() {
  return (
    <motion.div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-[100] grid place-items-center bg-ink-950"
      exit={{ clipPath: 'inset(0 0 100% 0)' }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="flex flex-col items-center gap-6">
        <motion.svg viewBox="0 0 64 64" className="h-16 w-16" initial="hidden" animate="visible" aria-hidden="true">
          <defs>
            <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#5BE7FF" />
              <stop offset="1" stopColor="#7C6CFF" />
            </linearGradient>
          </defs>
          <motion.path
            d="M32 10 50 17v14c0 11-7.6 19.6-18 23-10.4-3.4-18-12-18-23V17z"
            fill="none" stroke="url(#lg)" strokeWidth="3" strokeLinejoin="round"
            variants={{ hidden: { pathLength: 0 }, visible: { pathLength: 1 } }}
            transition={{ duration: 1, ease: 'easeInOut' }}
          />
        </motion.svg>
        <ScrambleText text="Threatitect" className="font-display text-xl tracking-wide text-white" />
        <span className="sr-only">Loading site</span>
      </div>
    </motion.div>
  );
}
