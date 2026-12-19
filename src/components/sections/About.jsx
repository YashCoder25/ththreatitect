import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { pillars } from '../../data/pillars';
import { site } from '../../data/site';
import useMediaQuery from '../../hooks/useMediaQuery';
import GlassCard from '../ui/GlassCard';
import Section from '../ui/Section';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const listRef = useRef(null);
  const isMobile = useMediaQuery('(max-width: 767px)');

  useEffect(() => {
    const el = listRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.about-pillar', {
        y: isMobile ? 16 : 32,
        opacity: 0,
        duration: isMobile ? 0.45 : 0.75,
        stagger: isMobile ? 0.08 : 0.14,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: isMobile ? 'top 92%' : 'top 82%',
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [isMobile]);

  return (
    <Section
      split
      id="about"
      className="relative bg-snow"
      title="Technology, cybersecurity and GRC, working as one."
      intro={site.intro}
    >
      <ul ref={listRef} className="grid gap-4">
        {pillars.map(({ id, title, promise, icon: Icon, body }, i) => (
          <li key={id} className="about-pillar">
            <GlassCard as="article" className="rounded-2xl p-5 sm:p-7">
              {/* Phones: icon sits above the text so the copy uses the full card width. */}
              <div className="flex flex-col items-start gap-3.5 sm:flex-row sm:gap-5">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-cobalt/20 bg-ice text-cobalt transition-colors duration-300 group-hover:bg-cobalt group-hover:text-snow">
                  <Icon aria-hidden="true" className="text-xl" />
                </div>
                <div className="w-full min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-xl font-semibold text-navy">{title}</h3>
                    <span className="font-mono text-xs font-semibold text-cobalt">0{i + 1}</span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-cobalt">{promise}</p>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-slate sm:text-base">{body}</p>
                </div>
              </div>
            </GlassCard>
          </li>
        ))}
      </ul>
    </Section>
  );
}
