import { pillars } from '../../data/pillars';
import { site } from '../../data/site';
import Reveal from '../ui/Reveal';
import Section from '../ui/Section';

export default function About() {
  return (
    <Section split id="about" title="Cybersecurity and GRC, working as one." intro={site.description}>
      <ul className="grid gap-4">
        {pillars.map(({ id, title, promise, icon: Icon, body }, i) => (
          <Reveal as="li" key={id} delay={i * 0.12}>
            <div className="glass flex gap-5 rounded-2xl p-6">
              <Icon aria-hidden="true" className="mt-1 shrink-0 text-2xl text-signal" />
              <div>
                <h3 className="text-xl font-semibold">{title}</h3>
                <p className="mt-1 text-sm text-signal">{promise}</p>
                <p className="mt-3">{body}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
