import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const GLYPHS = '!<>-_\\/[]{}=+*^?#01';
const mask = (text) => text.replace(/\S/g, '·');

/** Reveals `text` left to right, scrambling characters not yet revealed. */
export default function useScramble(text, { start = true, delay = 0, speed = 30 } = {}) {
  const reduce = useReducedMotion();
  const [output, setOutput] = useState(() => (reduce ? text : mask(text)));

  useEffect(() => {
    if (reduce) return setOutput(text);
    if (!start) return setOutput(mask(text));

    let raf;
    let t0;
    const tick = (t) => {
      t0 ??= t;
      const elapsed = t - t0 - delay;
      if (elapsed >= 0) {
        const revealed = Math.min(text.length, Math.floor(elapsed / speed));
        let next = text.slice(0, revealed);
        for (let i = revealed; i < text.length; i++) {
          next += text[i] === ' ' ? ' ' : GLYPHS[(Math.random() * GLYPHS.length) | 0];
        }
        setOutput(next);
        if (revealed >= text.length) return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [text, start, delay, speed, reduce]);

  return output;
}
