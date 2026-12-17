import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';
import { navLinks } from '../../data/site';
import useScrollSpy from '../../hooks/useScrollSpy';
import useScrolled from '../../hooks/useScrolled';
import useLockBodyScroll from '../../hooks/useLockBodyScroll';
import Logo from './Logo';

const ids = navLinks.map((l) => l.id);

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const active = useScrollSpy(ids);
  const scrolled = useScrolled();
  useLockBodyScroll(open);
  const light = scrolled && !open; // white bar once past the hero's top edge; otherwise sits on navy

  useEffect(() => {
    const els = document.querySelectorAll('main, footer');
    els.forEach((el) => el.toggleAttribute('inert', open));
    const mq = window.matchMedia('(min-width: 1024px)');
    const close = () => mq.matches && setOpen(false);
    mq.addEventListener('change', close);
    return () => mq.removeEventListener('change', close);
  }, [open]);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)]">
      <nav
        aria-label="Primary"
        className={`container-x mt-4 flex items-center justify-between rounded-full border px-4 py-2 backdrop-blur-xl transition-colors duration-500 sm:max-w-5xl sm:px-5 ${
          light ? 'border-navy/10 bg-snow/90 shadow-[0_18px_40px_-24px_rgba(10,37,64,0.5)]' : 'border-snow/15 bg-snow/[0.07]'
        }`}
      >
        <div onClick={() => setOpen(false)}><Logo onDark={!light} /></div>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? 'true' : undefined}
                className={`relative rounded-full px-3 py-2 text-sm transition-colors ${light ? 'text-slate hover:text-navy aria-[current]:text-navy' : 'text-snow/80 hover:text-snow aria-[current]:text-snow'}`}
              >
                {active === id && (
                  <motion.span
                    layoutId="nav-pill"
                    className={`absolute inset-0 -z-10 rounded-full ${light ? 'bg-ice' : 'bg-snow/10'}`}
                    transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                  />
                )}
                {label}
              </a>
            </li>
          ))}
        </ul>

        <a href="#contact" className="hidden rounded-full bg-cobalt px-5 py-2 text-sm font-semibold text-snow shadow-[0_8px_24px_-8px_rgba(0,102,255,0.9)] transition hover:bg-cobalt-dark lg:inline-block">
          Get Started
        </a>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-full lg:hidden" style={{ color: light ? '#0A2540' : '#FFFFFF' }}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 top-0 -z-10 bg-navy-950/[0.97] backdrop-blur-xl lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <ul className="container-x flex h-full flex-col justify-center gap-2">
              {navLinks.map(({ id, label }, i) => (
                <motion.li
                  key={id}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i + 0.1 }}
                >
                  <a
                    href={`#${id}`}
                    onClick={() => setOpen(false)}
                    className="block py-2 font-display text-4xl font-semibold text-snow"
                  >
                    {label}
                  </a>
                </motion.li>
              ))}
              <li><a href="#contact" onClick={() => setOpen(false)} className="mt-4 inline-block rounded-full bg-cobalt px-6 py-3 font-semibold text-snow">Get Started</a></li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
