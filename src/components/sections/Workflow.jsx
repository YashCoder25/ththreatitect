import { motion } from 'framer-motion';
import { approach } from '../../data/approach';
import Section from '../ui/Section';

// The five engagement stages from approach.js, grouped into three steps.
const steps = [['Identify Threats', 0, 2], ['Analyze & Manage Risks', 2, 3], ['Strengthen Security', 3, 5]];

export default function Workflow() {
  return (
    <Section id="how" className="bg-ice" title="How it works" intro="Offence informs defence, and both feed governance.">
      <ol className="grid gap-10 md:grid-cols-3 md:gap-6">
        {steps.map(([title, from, to], i) => (
          <li key={title}>
            <motion.div aria-hidden="true" className="mb-6 h-px origin-left bg-cobalt" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.45 }} />
            <span className="font-display text-3xl text-cobalt">0{i + 1}</span>
            <h3 className="mt-3 text-xl font-semibold">{title}</h3>
            {approach.slice(from, to).map((a) => (
              <p key={a.step} className="mt-4"><strong className="block text-navy">{a.step} <span className="font-normal text-slate">({a.period})</span></strong>{a.body}</p>
            ))}
          </li>
        ))}
      </ol>
    </Section>
  );
}
