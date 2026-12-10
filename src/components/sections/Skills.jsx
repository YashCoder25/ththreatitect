import { capabilities, marqueeTerms } from '../../data/capabilities';
import Reveal from '../ui/Reveal';
import Section from '../ui/Section';

function Marquee({ items }) {
  const loop = [...items, ...items];
  return (
    <div aria-hidden="true" className="relative mt-20 overflow-hidden border-y border-white/[0.08] py-7 [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
      <div className="flex w-max animate-marquee gap-12 motion-reduce:animate-none">
        {loop.map((t, i) => (
          <span key={i} className="whitespace-nowrap font-display text-2xl text-white/25">{t}</span>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <Section id="skills" title="Capabilities" intro="Four disciplines that usually come from four vendors, run by one team.">
      <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2">
        {capabilities.map(({ group, items }, i) => (
          <Reveal key={group} delay={i * 0.08}>
            <h3 className="border-b border-white/10 pb-4 text-lg font-semibold">{group}</h3>
            <ul className="mt-5 flex flex-wrap gap-2.5">
              {items.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-white/10 px-4 py-2 text-sm text-white/80 transition hover:border-signal/60 hover:text-white"
                >
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
      <Marquee items={marqueeTerms} />
    </Section>
  );
}
