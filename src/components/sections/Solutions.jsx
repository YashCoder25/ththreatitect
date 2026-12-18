import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { services } from '../../data/services';
import { solutions } from '../../data/solutions';
import useMediaQuery from '../../hooks/useMediaQuery';
import Button from '../ui/Button';
import GlassCard from '../ui/GlassCard';
import Section from '../ui/Section';
import SecurityMap from './SecurityMap';

gsap.registerPlugin(ScrollTrigger);

function SolutionCard({ title, icon: Icon, text, services: ids, planned, selected }) {
  const [flipped, setFlipped] = useState(false);
  const frontButtonRef = useRef(null);
  const backButtonRef = useRef(null);
  const previousFlipped = useRef(flipped);
  const cardServices = services.filter((service) => ids.includes(service.id));

  useEffect(() => {
    if (previousFlipped.current === flipped) return;
    previousFlipped.current = flipped;
    (flipped ? backButtonRef : frontButtonRef).current?.focus();
  }, [flipped]);

  // Roadmap items are not offered yet, so they get a static card with no "view details" control.
  if (planned) {
    return (
      <GlassCard as="article" interactive={false} className="h-full border-dashed p-0">
        <div className="flex h-full min-h-[22rem] flex-col items-start p-5 sm:p-7">
          <span className="flex w-full items-center justify-between gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-xl border border-navy/10 bg-ice text-2xl text-slate">
              <Icon aria-hidden="true" />
            </span>
            <span className="rounded-full border border-navy/15 bg-ice px-2.5 py-1 text-xs font-medium text-navy">Roadmap</span>
          </span>
          <h3 className="mt-6 font-display text-xl font-semibold text-navy">{title}</h3>
          <p className="mt-3 text-slate">{text}</p>
          <p className="mt-auto pt-5 text-sm font-medium text-slate">Planned. Not yet offered.</p>
        </div>
      </GlassCard>
    );
  }

  return (
    <GlassCard as="article" className={`h-full p-0 ${selected ? 'border-cobalt ring-2 ring-cobalt/20' : ''}`}>
      <div className="relative h-full min-h-[22rem] [perspective:1000px]">
        <div
          className={`absolute inset-0 [transform-style:preserve-3d] transition-transform duration-700 motion-reduce:transition-none ${
            flipped ? '[transform:rotateY(180deg)]' : ''
          }`}
        >
          <button
            ref={frontButtonRef}
            type="button"
            aria-label={`Show details for ${title}`}
            aria-expanded={flipped}
            aria-hidden={flipped}
            tabIndex={flipped ? -1 : 0}
            onClick={() => setFlipped(true)}
            className="absolute inset-0 flex h-full w-full flex-col items-start p-5 text-left [backface-visibility:hidden] sm:p-7"
          >
            <span className="flex w-full items-center justify-between gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-xl border border-cobalt/20 bg-ice text-2xl text-cobalt transition-transform duration-300 group-hover:-translate-y-0.5">
                <Icon aria-hidden="true" />
              </span>
              {planned && (
                <span className="rounded-full border border-navy/15 bg-ice px-2.5 py-1 text-xs font-medium text-navy">
                  Roadmap
                </span>
              )}
            </span>
            <span className="mt-6 block font-display text-xl font-semibold text-navy">{title}{selected && <span className="sr-only"> (currently shown in the map)</span>}</span>
            <span className="mt-3 block text-slate">{text}</span>
            <span className="mt-auto pt-5 text-sm font-semibold text-cobalt">Select to view details</span>
          </button>

          <div
            aria-hidden={!flipped}
            className="absolute inset-0 flex h-full flex-col overflow-y-auto p-5 [backface-visibility:hidden] [transform:rotateY(180deg)] sm:p-7"
          >
            <h3 className="font-display text-xl font-semibold text-navy">{title}</h3>
            {cardServices.length > 0 ? (
              <ul className="mt-4 space-y-4 text-sm">
                {cardServices.map((service) => (
                  <li key={service.id}>
                    <h4 className="font-semibold text-navy">{service.title}</h4>
                    <p className="mt-1 text-slate">{service.summary}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 text-sm text-slate">{text}</p>
            )}
            <Button
              ref={backButtonRef}
              type="button"
              variant="link"
              size="none"
              tabIndex={flipped ? 0 : -1}
              onClick={() => setFlipped(false)}
              className="mt-auto self-start pt-5 text-sm"
              aria-label={`Show ${title} overview`}
            >
              Back to overview
            </Button>
          </div>
        </div>
      </div>
    </GlassCard>
  );
}

const mapNodes = solutions.filter((s) => !s.planned);

export default function Solutions() {
  const gridRef = useRef(null);
  const [activeTitle, setActiveTitle] = useState(mapNodes[0].title);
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
        <li className="solution-card sm:col-span-2 lg:col-span-2">
          <GlassCard as="div" className="flex h-full flex-col justify-center p-5 sm:p-8">
            <SecurityMap activeTitle={activeTitle} onSelect={setActiveTitle} />
          </GlassCard>
        </li>
        {solutions.map((solution) => (
          <li key={solution.title} className="solution-card">
            <SolutionCard {...solution} selected={solution.title === activeTitle} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
