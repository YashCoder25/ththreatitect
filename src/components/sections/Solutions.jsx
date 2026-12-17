import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { services } from '../../data/services';
import { solutions } from '../../data/solutions';
import useMediaQuery from '../../hooks/useMediaQuery';
import GlassCard from '../ui/GlassCard';
import Section from '../ui/Section';
import SecurityMap from './SecurityMap';

gsap.registerPlugin(ScrollTrigger);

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
        scrollTrigger: { trigger: el, start: 'top 82%', once: true },
      });
    }, el);

    return () => ctx.revert();
  }, [isMobile]);

  return (
    <Section id="solutions" className="bg-ice" title="Solutions" intro="Pick a single engagement or combine them into one program.">
      <ul ref={gridRef} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <li className="solution-card sm:col-span-2 lg:col-span-1 lg:row-span-2">
          <GlassCard as="div" className="flex h-full flex-col justify-center p-6 sm:p-8">
            <SecurityMap />
          </GlassCard>
        </li>
        {solutions.map(({ title, icon: Icon, text, services: ids, planned }) => (
          <li key={title} className="solution-card">
            <GlassCard as="article" className={`h-full p-7 ${planned ? 'border-dashed' : ''}`}>
              <div className="flex items-center justify-between gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-xl border border-cobalt/20 bg-ice text-2xl text-cobalt transition-transform duration-300 group-hover:-translate-y-0.5">
                  <Icon aria-hidden="true" />
                </span>
                {planned && (
                  <span className="rounded-full border border-navy/15 bg-ice px-2.5 py-1 text-xs font-medium text-navy">
                    Roadmap
                  </span>
                )}
              </div>
              <h3 className="mt-6 text-xl font-semibold text-navy">{title}</h3>
              <p className="mt-3 text-slate">{text}</p>
              {planned && <p className="mt-4 text-sm font-medium text-navy">Planned. Not yet offered.</p>}
              <ul className="mt-5 space-y-2.5 text-sm">
                {services.filter((s) => ids.includes(s.id)).map((s) => (
                  <li key={s.id}>
                    <details className="rounded-xl border border-navy/10 bg-ice/50 px-3.5 py-2.5 transition hover:border-cobalt/35">
                      <summary className="cursor-pointer font-medium text-navy hover:text-cobalt">{s.title}</summary>
                      <p className="mt-2 text-slate">{s.summary}</p>
                    </details>
                  </li>
                ))}
              </ul>
            </GlassCard>
          </li>
        ))}
      </ul>
    </Section>
  );
}
