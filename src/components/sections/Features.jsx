import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiInfo } from 'react-icons/fi';
import { features } from '../../data/features';
import Button from '../ui/Button';
import Section from '../ui/Section';

export default function Features() {
  const [i, setI] = useState(0);
  const { title, text, image, alt, rows } = features[i];

  return (
    <Section
      id="features"
      className="bg-snow"
      title="Platform features"
      intro="Explore what each part of the planned Threatitect platform could look like."
    >
      <p role="note" className="mb-6 flex items-start gap-3 rounded-2xl border border-navy/10 bg-ice px-5 py-4 text-sm text-slate">
        <FiInfo aria-hidden="true" className="mt-0.5 shrink-0 text-lg text-navy" />
        <span><strong className="font-semibold text-navy">Design concept.</strong> This is a preview of a planned platform, not a live product, and it shows no real data.</span>
      </p>
      <div className="grid gap-5 lg:grid-cols-[1fr_1.65fr]">
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1" role="group" aria-label="Choose a feature">
          {features.map((f, n) => {
            const active = n === i;
            return (
              <Button
                key={f.title}
                type="button"
                variant="control"
                size="none"
                aria-pressed={active}
                onClick={() => setI(n)}
                className={`relative isolate flex items-center gap-4 rounded-2xl border p-3 text-left ${
                  active
                    ? 'border-cobalt/60 text-navy'
                    : 'border-navy/10 bg-snow text-slate hover:border-cobalt/40 hover:text-navy'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="feature-active-bg"
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 rounded-2xl bg-ice"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                  />
                )}
                <span
                  aria-hidden="true"
                  className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl text-xl transition-colors ${
                    active ? 'bg-cobalt text-snow shadow-[0_8px_20px_-8px_rgba(0,102,255,0.8)]' : 'bg-ice text-navy'
                  }`}
                >
                  <f.icon />
                </span>
                <div>
                  <span className="block font-display text-sm font-semibold text-navy">{f.title}</span>
                  <span className="mt-0.5 block text-xs text-slate">{f.text}</span>
                </div>
              </Button>
            );
          })}
        </div>

        <div className="glass flex flex-col overflow-hidden rounded-3xl" aria-live="polite">
          <div className="relative overflow-hidden border-b border-navy/10 bg-ice p-6">
            <AnimatePresence mode="wait">
              <motion.img
                key={image}
                src={image}
                alt={alt}
                width="1200"
                height="600"
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.985 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="block h-auto w-full rounded-2xl border border-navy/10"
              />
            </AnimatePresence>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-navy/10 px-6 py-5">
                <div>
                  <h3 className="text-2xl font-semibold text-navy">{title}</h3>
                  <p className="mt-1 text-slate">{text}</p>
                </div>
                <span className="rounded-full border border-navy/15 bg-ice px-3 py-1 text-xs font-medium text-slate">Concept preview</span>
              </div>

              <dl className="grid gap-px bg-navy/10 sm:grid-cols-3">
                {rows.map(([name, detail]) => (
                  <div key={name} className="bg-snow px-6 py-5">
                    <dt className="font-semibold text-navy">{name}</dt>
                    <dd className="mt-2 text-sm text-slate">{detail}</dd>
                  </div>
                ))}
              </dl>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
}
