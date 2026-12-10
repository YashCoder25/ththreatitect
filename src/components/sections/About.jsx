import { pillars } from '../../data/pillars';
import { site } from '../../data/site';
import GlassCard from '../ui/GlassCard';
import Reveal from '../ui/Reveal';
import Section from '../ui/Section';

export default function About() {
  return (
    <Section
      id="about"
      title="One partner for what you build, defend and govern."
      intro={site.description}
    >
      <ul className="grid gap-5 md:grid-cols-3">
        {pillars.map(({ id, title, promise, icon: Icon, body }, i) => (
          <Reveal as="li" key={id} delay={i * 0.1}>
            <GlassCard className="h-full p-7 sm:p-8">
              <div className="mb-8 flex items-center justify-between">
                <span className="grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-white/[0.045]">
                  <Icon className="text-2xl text-signal" aria-hidden="true" />
                </span>
                <span className="font-mono text-[10px] tracking-[0.22em] text-mist/50">0{i + 1}</span>
              </div>
              <h3 className="text-[1.7rem] font-semibold leading-tight">{title}</h3>
              <p className="mt-2 text-sm font-medium text-alert">{promise}</p>
              <p className="mt-5 leading-[1.75] text-mist">{body}</p>
            </GlassCard>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
