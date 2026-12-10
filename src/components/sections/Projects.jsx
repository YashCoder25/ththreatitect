import { services } from '../../data/services';
import Reveal from '../ui/Reveal';
import Section from '../ui/Section';
import ProjectCard from './ProjectCard';

// Full class names so Tailwind can detect them at build time
const spanClass = { 2: 'lg:col-span-2', 3: 'lg:col-span-3', 4: 'sm:col-span-2 lg:col-span-4' };

export default function Projects() {
  return (
    <Section id="projects" title="Services" intro="Pick a single engagement or combine them into one program.">
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
        {services.map((s, i) => (
          <Reveal
            as="li"
            key={s.id}
            delay={(i % 3) * 0.08}
            className={spanClass[s.span] ?? 'lg:col-span-2'}
          >
            <ProjectCard {...s} featured={s.span === 4} />
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
