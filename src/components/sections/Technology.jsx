import { SiReact, SiVite, SiTailwindcss, SiFramer, SiReactrouter, SiGithubactions } from 'react-icons/si';
import { FiSettings } from 'react-icons/fi';
import Section from '../ui/Section';

// Taken from package.json and .github/workflows.
const stack = [
  ['React 18', 'Interface', SiReact], ['Vite 5', 'Build tool', SiVite], ['Tailwind CSS 3', 'Styling', SiTailwindcss],
  ['Framer Motion 11', 'Animation', SiFramer], ['React Router 6', 'Routing', SiReactrouter],
  ['PostCSS', 'CSS processing', FiSettings], ['GitHub Actions', 'Deployment to Pages', SiGithubactions],
];

export default function Technology() {
  return (
    <Section id="technology" title="Technology" intro="What this website is built with.">
      <ul className="flex flex-wrap gap-3">
        {stack.map(([name, role, Icon]) => (
          <li key={name} className="glass flex grow basis-56 items-center gap-4 rounded-xl p-5 transition hover:-translate-y-1 hover:border-signal/60">
            <Icon aria-hidden="true" className="text-2xl text-signal" />
            <span><strong className="block text-white">{name}</strong><span className="text-sm">{role}</span></span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
