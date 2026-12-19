import { navLinks, site, socials } from '../../data/site';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="on-navy bg-navy-950 text-snow/80 pb-[max(2rem,env(safe-area-inset-bottom))] pt-12 sm:pt-14">
      <div className="container-x grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-[1.5fr_1fr_0.8fr] md:gap-10">
        <div className="sm:col-span-2 md:col-span-1">
          <Logo onDark />
          <p className="mt-3.5 max-w-xs text-sm leading-relaxed sm:mt-4">{site.tagline} Integrated Technology, Cybersecurity and GRC.</p>
        </div>
        <nav aria-label="Footer">
          <h3 className="mb-3 text-sm font-semibold text-snow sm:mb-4">Explore</h3>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-0.5 text-sm sm:grid-cols-1 sm:gap-y-2">
            {navLinks.map((l) => (
              <li key={l.id}><a className="block py-2 transition hover:text-sky sm:py-1.5 lg:py-0" href={`#${l.id}`}>{l.label}</a></li>
            ))}
          </ul>
        </nav>
        <div>
          <h3 className="mb-3 text-sm font-semibold text-snow sm:mb-4">Connect</h3>
          <ul className="flex flex-wrap gap-3">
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
      <p className="container-x mt-10 text-xs text-snow/60 sm:mt-12">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </p>
    </footer>
  );
}
