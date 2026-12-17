import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import useMediaQuery from '../../hooks/useMediaQuery';

const ACTION_SEL = 'a, button, summary, [role="button"], [data-cursor="action"]';
const TEXT_SEL = 'input:not([type="checkbox"]):not([type="radio"]):not([type="submit"]):not([type="button"]), textarea, select';

/**
 * Unique Threatitect tactical lock-on reticle cursor:
 * - Zero-lag center diamond core (dual snow/cobalt contrast on both light & dark sections)
 * - Spring-tracked 4-corner tactical brackets that rotate into a diamond lock on interactive targets
 * - Smooth trailing cobalt aura & click shockwave pulse
 * - Morphs into a sleek vertical beam over text inputs
 */
export default function CustomCursor() {
  const finePointer = useMediaQuery('(pointer: fine)');
  const reduce = useReducedMotion();
  const enabled = finePointer && !reduce;

  const x = useMotionValue(-120);
  const y = useMotionValue(-120);
  const reticleX = useSpring(x, { stiffness: 440, damping: 32, mass: 0.3 });
  const reticleY = useSpring(y, { stiffness: 440, damping: 32, mass: 0.3 });
  const auraX = useSpring(x, { stiffness: 170, damping: 26, mass: 0.65 });
  const auraY = useSpring(y, { stiffness: 170, damping: 26, mass: 0.65 });

  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState('default'); // 'default' | 'action' | 'text'
  const [pressed, setPressed] = useState(false);
  const [pulse, setPulse] = useState(null); // { id, x, y }

  const visibleRef = useRef(false);
  const modeRef = useRef('default');

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add('has-custom-cursor');

    const resolveMode = (target) => {
      if (!target?.closest) return 'default';
      if (target.closest(TEXT_SEL)) return 'text';
      if (target.closest(ACTION_SEL)) return 'action';
      return 'default';
    };

    const onMove = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);

      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }

      const nextMode = resolveMode(e.target);
      if (nextMode !== modeRef.current) {
        modeRef.current = nextMode;
        setMode(nextMode);
      }
    };

    const onDown = (e) => {
      setPressed(true);
      setPulse({ id: performance.now(), x: e.clientX, y: e.clientY });
    };

    const onUp = () => setPressed(false);

    const onLeave = () => {
      visibleRef.current = false;
      setVisible(false);
      setPressed(false);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.addEventListener('pointerleave', onLeave);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const isAction = mode === 'action';
  const isText = mode === 'text';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[95]"
      style={{ opacity: visible ? 1 : 0, transition: 'opacity 180ms ease-out' }}
    >
      {/* Liquid trailing cobalt aura */}
      <motion.div
        className="absolute left-0 top-0 h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full will-change-transform"
        style={{
          x: auraX,
          y: auraY,
          background: 'radial-gradient(circle, rgba(0,102,255,0.22) 0%, rgba(127,176,255,0.08) 45%, transparent 72%)',
        }}
        animate={{
          scale: isAction ? 1.55 : isText ? 0.7 : 1,
          opacity: isText ? 0.35 : 0.9,
        }}
        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
      />

      {/* Click shockwave ping */}
      {pulse && (
        <motion.div
          key={pulse.id}
          className="absolute left-0 top-0 h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cobalt/80 will-change-transform"
          style={{ x: pulse.x, y: pulse.y }}
          initial={{ scale: 0.4, opacity: 0.85 }}
          animate={{ scale: 2.1, opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        />
      )}

      {/* Tactical 4-corner lock-on brackets */}
      <motion.div
        className="absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 will-change-transform"
        style={{ x: reticleX, y: reticleY }}
        animate={{
          scale: isText ? 0.2 : pressed ? 0.78 : isAction ? 1.32 : 1,
          rotate: isAction ? 45 : 0,
          opacity: isText ? 0 : 1,
        }}
        transition={{ type: 'spring', stiffness: 380, damping: 26 }}
      >
        <svg
          width="34"
          height="34"
          viewBox="0 0 34 34"
          fill="none"
          className="drop-shadow-[0_0_8px_rgba(0,102,255,0.45)]"
        >
          {/* Outer contrast shadow path for visibility on both white and navy */}
          <g stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="3" strokeLinecap="square">
            <path d="M2 9V2H9" />
            <path d="M25 2H32V9" />
            <path d="M32 25V32H25" />
            <path d="M9 32H2V25" />
          </g>
          {/* Sharp cobalt tactical corners */}
          <g stroke="#0066FF" strokeWidth="1.75" strokeLinecap="square">
            <path d="M2 9V2H9" />
            <path d="M25 2H32V9" />
            <path d="M32 25V32H25" />
            <path d="M9 32H2V25" />
          </g>
        </svg>
      </motion.div>

      {/* Text input cyber I-beam */}
      <motion.div
        className="absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 will-change-transform"
        style={{ x, y }}
        animate={{
          scaleY: isText ? 1 : 0.2,
          opacity: isText ? 1 : 0,
        }}
        transition={{ duration: 0.16, ease: 'easeOut' }}
      >
        <div className="relative h-6 w-0.5 rounded-full bg-cobalt shadow-[0_0_10px_rgba(0,102,255,0.85)]">
          <span className="absolute -left-1 top-0 h-0.5 w-2.5 rounded-full bg-cobalt" />
          <span className="absolute -left-1 bottom-0 h-0.5 w-2.5 rounded-full bg-cobalt" />
        </div>
      </motion.div>

      {/* Zero-lag center diamond node */}
      <motion.div
        className="absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 will-change-transform"
        style={{ x, y }}
        animate={{
          scale: isText ? 0 : pressed ? 1.45 : isAction ? 1.15 : 1,
          rotate: isAction ? 90 : 45,
          opacity: isText ? 0 : 1,
        }}
        transition={{ type: 'spring', stiffness: 520, damping: 28 }}
      >
        <div className="h-2 w-2 rounded-[2px] border border-snow bg-cobalt shadow-[0_0_10px_rgba(0,102,255,0.9)]" />
      </motion.div>
    </div>
  );
}
