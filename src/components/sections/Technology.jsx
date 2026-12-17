import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SiReact, SiVite, SiTailwindcss, SiFramer, SiReactrouter, SiGithubactions, SiThreedotjs, SiGreensock } from 'react-icons/si';
import { FiCheckCircle, FiSettings } from 'react-icons/fi';
import useMediaQuery from '../../hooks/useMediaQuery';
import Section from '../ui/Section';

gsap.registerPlugin(ScrollTrigger);

// Taken from package.json and .github/workflows.
const stack = [
  ['React 18', 'Interface', SiReact],
  ['Three.js / R3F', '3D WebGL scene', SiThreedotjs],
  ['GSAP ScrollTrigger', 'Scroll choreography', SiGreensock],
  ['Lenis', 'Smooth scrolling', FiSettings],
  ['Framer Motion 11', 'UI motion', SiFramer],
  ['Tailwind CSS 3', 'Design system', SiTailwindcss],
  ['Vite 5', 'Build & bundling', SiVite],
  ['React Router 6', 'Routing', SiReactrouter],
  ['GitHub Actions', 'Deployment to Pages', SiGithubactions],
];

const standards = [
  ['ISO 27001', 'ISMS gap analysis, risk registers, and certification readiness'],
  ['SOC 2', 'Trust Services Criteria controls and continuous audit evidence'],
  ['OWASP & Secure SDLC', 'Threat modelling and code review embedded from sprint one'],
  ['24/7 Managed SOC', 'Continuous telemetry, alert triage, and incident escalation'],
];

export default function Technology() {
  const wrapRef = useRef(null);
  const isMobile = useMediaQuery('(max-width: 767px)');

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.tech-item', {
        y: isMobile ? 12 : 20,
        opacity: 0,
        duration: isMobile ? 0.4 : 0.55,
        stagger: 0.05,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: el, start: 'top 82%', once: true },
      });
    }, el);

    return () => ctx.revert();
  }, [isMobile]);

  return (
    <Section
      id="technology"
      className="bg-ice"
      title="Built on modern engineering & enterprise trust."
      intro="The frameworks powering this experience alongside the security and compliance standards we deliver for clients."
    >
      <div ref={wrapRef} className="space-y-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {standards.map(([title, detail]) => (
            <div key={title} className="tech-item glass rounded-2xl p-5 transition duration-300 hover:-translate-y-1 hover:border-cobalt/50">
              <div className="flex items-center gap-2.5 text-cobalt">
                <FiCheckCircle aria-hidden="true" className="shrink-0 text-lg" />
                <h3 className="font-display text-base font-semibold text-navy">{title}</h3>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-slate">{detail}</p>
            </div>
          ))}
        </div>

        <div>
          <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-slate">
            Platform &amp; Web Engineering Stack
          </p>
          <ul className="flex flex-wrap gap-3">
            {stack.map(([name, role, Icon]) => (
              <li
                key={name}
                className="tech-item glass flex grow basis-52 items-center gap-4 rounded-xl p-4 transition duration-300 hover:-translate-y-1 hover:border-cobalt/60"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-ice text-cobalt">
                  <Icon aria-hidden="true" className="text-xl" />
                </span>
                <span>
                  <strong className="block text-sm text-navy">{name}</strong>
                  <span className="text-xs text-slate">{role}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
