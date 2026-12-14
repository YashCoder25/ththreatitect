import { services } from '../../data/services';
import { solutions } from '../../data/solutions';
import GlassCard from '../ui/GlassCard';
import Reveal from '../ui/Reveal';
import Section from '../ui/Section';
import SecurityMap from './SecurityMap';

export default function Solutions() {
  return (
    <Section id="solutions" className="bg-ice" title="Solutions" intro="Pick a single engagement or combine them into one program.">
      <div className="mb-10"><SecurityMap /></div>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {solutions.map(({ title, icon: Icon, text, services: ids, planned, wide }, i) => (
          <Reveal as="li" key={title} delay={(i % 3) * 0.08} className={wide ? 'sm:col-span-2 lg:col-span-3' : ''}>
            <GlassCard as="article" className={`h-full p-7 ${planned ? 'border-dashed' : ''}`}>
              <Icon aria-hidden="true" className="text-3xl text-cobalt transition-transform duration-300 group-hover:-translate-y-1" />
              <h3 className="mt-6 text-xl font-semibold">{title}</h3>
              <p className="mt-3">{text}</p>
              {planned && <p className="mt-5 text-sm text-navy">Planned. Not yet offered.</p>}
              <ul className="mt-5 space-y-3 text-sm">
                {services.filter((s) => ids.includes(s.id)).map((s) => (
                  <li key={s.id}>
                    <details>
                      <summary className="cursor-pointer text-navy hover:text-cobalt">{s.title}</summary>
                      <p className="mt-2">{s.summary}</p>
                    </details>
                  </li>
                ))}
              </ul>
            </GlassCard>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
