import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { features, video } from '../../data/features';
import Section from '../ui/Section';

/** Stock footage: loads when scrolled into view, stays paused for reduced motion. */
function Footage() {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.5 });
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    if (inView) ref.current.play().catch(() => {});
    else ref.current.pause();
  }, [inView, reduce]);
  return (
    <figure className="mt-6">
      <video ref={ref} src={video.src} poster={video.poster} muted loop playsInline controls preload="none"
        aria-label="Stock footage of a security interface on a monitor"
        className="aspect-video w-full rounded-2xl border border-ink-700 bg-ink-900 object-cover lg:aspect-[21/9]" />
      <figcaption className="mt-3 text-sm">
        Illustrative stock media from <a className="underline hover:text-signal" href="https://www.pexels.com/license/" target="_blank" rel="noopener noreferrer">Pexels</a>. It does not show Threatitect staff, clients or software.
      </figcaption>
    </figure>
  );
}

export default function Features() {
  const [i, setI] = useState(0);
  const { title, text, photo, alt, rows } = features[i];
  return (
    <Section id="features" title="Platform features" intro="A preview of the planned Threatitect platform. It is a design concept, not a live product, and shows no real data.">
      <div className="grid gap-4 lg:grid-cols-[1fr_1.6fr]">
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1" role="group" aria-label="Choose a feature">
          {features.map((f, n) => (
            <button key={f.title} type="button" aria-pressed={n === i} onClick={() => setI(n)}
              className="flex items-center gap-4 rounded-xl border border-ink-700 p-2.5 text-left transition hover:border-signal/50 hover:text-white aria-pressed:border-signal aria-pressed:bg-ink-800 aria-pressed:text-white">
              <img src={`${f.photo}&w=160`} alt="" loading="lazy" width="64" height="48" className="h-12 w-16 shrink-0 rounded-lg bg-ink-700 object-cover" />
              {f.title}
            </button>
          ))}
        </div>
        <div className="glass flex flex-col overflow-hidden rounded-2xl" aria-live="polite">
          <div className="relative h-64 bg-ink-800 sm:h-80 lg:h-auto lg:min-h-[16rem] lg:flex-1">
            <img key={photo} src={`${photo}&w=1200`} alt={alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/40 to-transparent" />
            <p className="absolute right-4 top-4 rounded-md border border-signal/50 bg-ink-950/80 px-2 py-1 text-xs text-signal">Concept preview</p>
            <div className="absolute inset-x-6 bottom-4">
              <h3 className="text-2xl font-semibold sm:text-3xl">{title}</h3>
              <p className="mt-1 text-white">{text}</p>
            </div>
          </div>
          <dl className="grid gap-px bg-ink-700 sm:grid-cols-3">
            {rows.map(([name, detail]) => (
              <div key={name} className="bg-ink-900 p-5">
                <dt className="font-semibold text-white">{name}</dt>
                <dd className="mt-2 text-sm">{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <Footage />
    </Section>
  );
}
