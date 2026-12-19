import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiRotateCw } from 'react-icons/fi';
import { solutions } from '../../data/solutions';
import useMediaQuery from '../../hooks/useMediaQuery';
import Section from '../ui/Section';

gsap.registerPlugin(ScrollTrigger);

const face =
  'col-start-1 row-start-1 flex flex-col rounded-sm border-t-4 p-4 shadow-[0_12px_30px_-22px_rgba(10,37,64,0.55)] [backface-visibility:hidden] [-webkit-backface-visibility:hidden] sm:p-6';

/** One whole-card button: tap or click anywhere to flip, tap again to flip back. */
function SolutionCard({ title, text, details }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <button
      type="button"
      aria-pressed={flipped}
      onClick={() => setFlipped((f) => !f)}
      className="group block h-full w-full text-left [perspective:1200px]"
    >
      <span
        className={`grid h-full min-h-[10.25rem] transition-transform duration-700 ease-out [transform-style:preserve-3d] [-webkit-transform-style:preserve-3d] motion-reduce:duration-150 sm:min-h-[12rem] ${
          flipped ? '[transform:rotateY(180deg)]' : ''
        }`}
      >
        {/* Front */}
        <span aria-hidden={flipped} className={`${face} border-cobalt bg-[#E6EFFC]`}>
          <span className="block font-heading text-[1.25rem] font-bold uppercase leading-[1.15] tracking-wide text-navy sm:text-2xl">
            {title}
          </span>
          <span className="mt-2.5 block text-[0.95rem] leading-relaxed text-slate sm:mt-3 sm:text-base">{text}</span>
          <span className="mt-auto flex items-center gap-1.5 pt-4 text-xs font-semibold uppercase tracking-[0.14em] text-cobalt sm:pt-5">
            <FiRotateCw aria-hidden="true" className="transition-transform duration-500 group-hover:rotate-180" />
            Tap to flip
          </span>
        </span>

        {/* Back */}
        <span aria-hidden={!flipped} className={`${face} border-sky bg-navy [transform:rotateY(180deg)]`}>
          <span className="block font-heading text-lg font-bold uppercase leading-tight tracking-wide text-sky sm:text-xl">
            {title}
          </span>
          <span className="mt-3 block space-y-2 text-sm leading-relaxed text-snow/90">
            {details.map((d) => (
              <span key={d} className="flex gap-2">
                <span aria-hidden="true" className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-cobalt" />
                <span>{d}</span>
              </span>
            ))}
          </span>
          <span className="mt-auto flex items-center gap-1.5 pt-4 text-xs font-semibold uppercase tracking-[0.14em] text-sky">
            <FiRotateCw aria-hidden="true" />
            Tap to go back
          </span>
        </span>
      </span>
    </button>
  );
}

export default function Solutions() {
  const gridRef = useRef(null);
  const isMobile = useMediaQuery('(max-width: 767px)');

  useEffect(() => {
    const el = gridRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.solution-card', {
        y: isMobile ? 16 : 26,
        opacity: 0,
        duration: isMobile ? 0.4 : 0.65,
        stagger: isMobile ? 0.05 : 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: el, start: isMobile ? 'top 92%' : 'top 85%', once: true },
      });
    }, el);

    return () => ctx.revert();
  }, [isMobile]);

  return (
    <Section id="solutions" className="bg-ice" title="Solutions" intro="Pick a single engagement or combine them into one program. Tap any card to see what's included.">
      <ul ref={gridRef} className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
        {solutions.map((solution) => (
          <li key={solution.title} className="solution-card">
            <SolutionCard {...solution} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
