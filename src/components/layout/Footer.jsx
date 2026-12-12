import { navLinks, site, socials } from '../../data/site';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 pb-[max(2rem,env(safe-area-inset-bottom))] pt-14">
      <div className="container-x grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed">{site.tagline} Integrated Technology, Cybersecurity and GRC.</p>
        </div>
        <nav aria-label="Footer">
          <h3 className="mb-4 text-sm font-semibold text-white">Explore</h3>
          <ul className="space-y-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.id}><a className="transition hover:text-signal" href={`#${l.id}`}>{l.label}</a></li>
            ))}
          </ul>
        </nav>
        <div>
          <h3 className="mb-4 text-sm font-semibold text-white">Connect</h3>
          <ul className="flex gap-3">
            {socials.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="glass grid h-10 w-10 place-items-center rounded-full transition hover:-translate-y-0.5 hover:text-signal"
                >
                  <Icon aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="container-x mt-12 text-xs text-mist/70">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </p>
    </footer>
  );
}
