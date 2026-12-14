import { useState } from 'react';
import { features } from '../../data/features';
import Section from '../ui/Section';

export default function Features() {
  const [i, setI] = useState(0);
  const { title, text, image, alt, rows } = features[i];
  return (
    <Section id="features" title="Platform features" intro="A preview of the planned Threatitect platform. It is a design concept, not a live product, and shows no real data.">
      <div className="grid gap-4 lg:grid-cols-[1fr_1.6fr]">
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1" role="group" aria-label="Choose a feature">
          {features.map((f, n) => (
            <button key={f.title} type="button" aria-pressed={n === i} onClick={() => setI(n)}
              className="flex items-center gap-4 rounded-xl border border-navy/15 p-2.5 text-left transition hover:border-cobalt/50 hover:text-navy aria-pressed:border-cobalt aria-pressed:bg-ice aria-pressed:text-navy">
              <span aria-hidden="true" className={`grid h-12 w-12 shrink-0 place-items-center rounded-lg text-xl ${n === i ? 'bg-cobalt text-snow' : 'bg-ice text-navy'}`}><f.icon /></span>
              {f.title}
            </button>
          ))}
        </div>
        <div className="glass flex flex-col overflow-hidden rounded-2xl" aria-live="polite">
          <div className="relative border-b border-navy/10 bg-ice">
            <img key={image} src={image} alt={alt} width="1200" height="600" className="block h-auto w-full" />
          </div>
          <div className="flex flex-1 flex-wrap items-center justify-between gap-3 border-b border-navy/10 px-6 py-5">
            <div>
              <h3 className="text-2xl font-semibold">{title}</h3>
              <p className="mt-1">{text}</p>
            </div>
            <p className="rounded-md border border-cobalt/40 px-2 py-1 text-xs text-cobalt">Concept preview</p>
          </div>
          <dl className="grid gap-px bg-navy/10 sm:grid-cols-3">
            {rows.map(([name, detail]) => (
              <div key={name} className="bg-snow p-5">
                <dt className="font-semibold text-navy">{name}</dt>
                <dd className="mt-2 text-sm">{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}
