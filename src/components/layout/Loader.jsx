import { motion } from 'framer-motion';
import logo from '../../assets/logo.svg';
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
        <img src={logo} alt="" className="h-16 w-16" />
        <ScrambleText text="Threatitect" className="font-display text-xl tracking-wide text-white" />
        <span className="sr-only">Loading site</span>
      </div>
    </motion.div>
  );
}
