import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { approach } from '../../data/approach';
import useMediaQuery from '../../hooks/useMediaQuery';
import Section from '../ui/Section';

gsap.registerPlugin(ScrollTrigger);

// The five engagement stages from approach.js, grouped into three steps.
const steps = [
  ['Identify Threats', 0, 2],
  ['Analyze & Manage Risks', 2, 3],
  ['Strengthen Security', 3, 5],
];

export default function Workflow() {
  const gridRef = useRef(null);
  const isMobile = useMediaQuery('(max-width: 767px)');

  useEffect(() => {
    const el = gridRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.workflow-line', {
        scaleX: 0,
        duration: isMobile ? 0.45 : 0.7,
        stagger: 0.18,
        ease: 'power3.out',
        transformOrigin: 'left center',
        scrollTrigger: { trigger: el, start: 'top 80%', once: true },
      });

      gsap.from('.workflow-card', {
        y: isMobile ? 16 : 28,
        opacity: 0,
        duration: isMobile ? 0.45 : 0.7,
        stagger: 0.15,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: el, start: 'top 80%', once: true },
      });
    }, el);

    return () => ctx.revert();
  }, [isMobile]);

  return (
    <Section
      id="how"
      className="on-navy relative overflow-hidden bg-navy text-snow/80"
      title="How it works"
      intro="Offence informs defence, and both feed governance."
    >
      <div className="cyber-grid-dark pointer-events-none absolute inset-0 opacity-30" />
      <ol ref={gridRef} className="relative grid gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3 lg:grid-rows-[repeat(4,auto)] lg:gap-y-0">
        {steps.map(([title, from, to], i) => (
          // On desktop each column shares the same four rows (header, title, card, card),
          // so headings and card edges line up; a single card spans both card rows.
          <li key={title} className="workflow-card glass-navy rounded-3xl p-5 sm:p-7 lg:row-span-4 lg:grid lg:grid-rows-subgrid">
            <div>
              <div aria-hidden="true" className="workflow-line mb-5 h-0.5 w-full bg-gradient-to-r from-cobalt via-sky to-transparent sm:mb-6" />
              <div className="flex items-center justify-between">
                <span className="font-display text-2xl font-bold text-sky sm:text-3xl">0{i + 1}</span>
                <span className="rounded-full border border-snow/15 bg-snow/[0.06] px-3 py-1 font-mono text-xs tracking-wide text-sky">
                  Phase 0{i + 1}
                </span>
              </div>
            </div>
            <h3 className="mt-3.5 text-lg font-semibold text-snow sm:mt-4 sm:text-xl">{title}</h3>
            {approach.slice(from, to).map((a, n, list) => (
                <div key={a.step} className={`mt-3.5 rounded-2xl border border-snow/10 bg-navy-950/65 p-4 sm:mt-4 ${list.length === 1 ? 'lg:row-span-2' : ''} ${n === 0 ? 'lg:mt-5' : ''}`}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <strong className="font-display text-sm font-semibold text-snow">{a.step}</strong>
                    <span className="font-mono text-xs text-sky">{a.period}</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-snow/80">{a.body}</p>
                </div>
            ))}
          </li>
        ))}
      </ol>
    </Section>
  );
}
