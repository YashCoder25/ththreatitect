import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { approach } from '../../data/approach';
import Reveal from '../ui/Reveal';
import Section from '../ui/Section';

export default function Experience() {
  const listRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 70%', 'end 60%'] });
  const height = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <Section id="experience" title="How an engagement runs" intro="Offence informs defence, and both feed governance.">
      <ol ref={listRef} className="relative ml-3 border-l border-white/10 sm:ml-6">
        <motion.span aria-hidden="true" className="absolute -left-px top-0 w-px bg-signal-gradient" style={{ height }} />
        {approach.map(({ step, period, body }, i) => (
          <Reveal as="li" key={step} className="relative pb-16 pl-10 last:pb-0 sm:pl-14">
            <span className="absolute -left-[13px] top-0 grid h-6 w-6 place-items-center rounded-full border border-signal/60 bg-ink-950 text-[11px] font-semibold text-signal">
              {i + 1}
            </span>
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-6">
              <h3 className="text-2xl font-semibold sm:text-3xl">{step}</h3>
              <span className="text-sm text-alert">{period}</span>
            </div>
            <p className="mt-3 max-w-xl leading-relaxed">{body}</p>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
