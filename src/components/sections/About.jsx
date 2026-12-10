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
            <GlassCard className="h-full p-8">
              <Icon className="mb-8 text-3xl text-signal" aria-hidden="true" />
              <h3 className="text-2xl font-semibold">{title}</h3>
              <p className="mt-1 text-sm font-medium text-alert">{promise}</p>
              <p className="mt-4 leading-relaxed">{body}</p>
            </GlassCard>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
