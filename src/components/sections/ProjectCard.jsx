import { motion } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import GlassCard from '../ui/GlassCard';

export default function ProjectCard({ title, summary, tags, icon: Icon, featured }) {
  return (
    <motion.div whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 300, damping: 22 }} className="h-full">
      <GlassCard as="article" className={`corner-cuts flex h-full flex-col p-7 ${featured ? 'sm:p-10' : ''}`}>
        <div className="mb-5 flex items-center justify-between border-b border-white/[0.07] pb-3 font-mono text-[9px] uppercase tracking-[0.22em] text-mist/60">
          <span>Threatitect / Service</span>
          <span className="text-signal">● Available</span>
        </div>
        <div className="flex items-start justify-between">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-signal-gradient text-xl text-ink-950">
            <Icon aria-hidden="true" />
          </span>
          <a
            href="#contact"
            aria-label={`Ask about ${title}`}
            className="grid h-10 w-10 place-items-center rounded-full border border-white/10 transition group-hover:rotate-45 group-hover:border-signal group-hover:text-signal"
          >
            <FiArrowUpRight aria-hidden="true" />
          </a>
        </div>
        <h3 className={`mt-10 font-semibold ${featured ? 'text-3xl' : 'text-2xl'}`}>{title}</h3>
        <p className="mt-3 flex-1 leading-relaxed">{summary}</p>
        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Categories">
          {tags.map((t) => (
            <li key={t} className="rounded-full bg-white/[0.06] px-3 py-1 text-xs text-white/70">{t}</li>
          ))}
        </ul>
      </GlassCard>
    </motion.div>
  );
}
