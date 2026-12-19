import { navLinks, site, socials } from '../../data/site';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="on-navy bg-navy-950 text-snow/80 pb-[max(2rem,env(safe-area-inset-bottom))] pt-14">
      <div className="container-x grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-[1.5fr_1fr_1fr] md:gap-10">
        <div className="col-span-2 md:col-span-1">
          <Logo onDark />
          <p className="mt-4 max-w-xs text-sm leading-relaxed">{site.tagline} Integrated Technology, Cybersecurity and GRC.</p>
        </div>
        <nav aria-label="Footer">
          <h3 className="mb-4 text-sm font-semibold text-snow">Explore</h3>
          <ul className="space-y-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.id}><a className="block py-2 transition hover:text-sky lg:py-0" href={`#${l.id}`}>{l.label}</a></li>
            ))}
          </ul>
        </nav>
        <div>
          <h3 className="mb-4 text-sm font-semibold text-snow">Connect</h3>
          <ul className="flex gap-3">
            {socials.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="border border-snow/20 grid h-11 w-11 place-items-center rounded-full transition hover:-translate-y-0.5 hover:text-sky lg:h-10 lg:w-10"
                >
                  <Icon aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="container-x mt-12 text-xs text-snow/60">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </p>
    </footer>
  );
}
