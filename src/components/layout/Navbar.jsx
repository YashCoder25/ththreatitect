import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';
import { navLinks } from '../../data/site';
import useScrollSpy from '../../hooks/useScrollSpy';
import useScrolled from '../../hooks/useScrolled';
import useLockBodyScroll from '../../hooks/useLockBodyScroll';
import Logo from './Logo';
import Button from '../ui/Button';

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
    <header className="fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] print:absolute">
      <div className="mx-auto mt-3 w-full max-w-5xl px-3 sm:mt-4 sm:px-6">
        <nav
          aria-label="Primary"
          className={`flex items-center justify-between rounded-full border px-4 py-1.5 backdrop-blur-xl transition-colors duration-500 sm:px-5 sm:py-2 ${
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

          <Button href="#contact" size="sm" className="hidden lg:inline-flex">
            Get Started
          </Button>

          <Button
            type="button"
            variant="control"
            size="none"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full p-0 lg:hidden"
            style={{ color: light ? '#0A2540' : '#FFFFFF' }}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <FiX size={21} /> : <FiMenu size={21} />}
          </Button>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            data-lenis-prevent
            className="fixed inset-0 -z-10 h-[100dvh] overflow-y-auto overscroll-contain bg-navy-950/[0.97] backdrop-blur-xl lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <ul className="container-x flex min-h-full flex-col justify-center pb-[max(2rem,env(safe-area-inset-bottom))] pt-[max(5.5rem,calc(env(safe-area-inset-top)+5rem))]">
              {navLinks.map(({ id, label }, i) => (
                <motion.li
                  key={id}
                  className="border-b border-snow/10"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i + 0.06 }}
                >
                  <a
                    href={`#${id}`}
                    onClick={() => setOpen(false)}
                    aria-current={active === id ? 'true' : undefined}
                    className="flex min-h-[3.25rem] items-center justify-between gap-4 py-2 font-display text-xl font-semibold text-snow/90 transition-colors aria-[current]:text-sky sm:min-h-[3.75rem] sm:text-2xl"
                  >
                    {label}
                    <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full transition-opacity ${active === id ? 'bg-cobalt opacity-100' : 'opacity-0'}`} />
                  </a>
                </motion.li>
              ))}
              <li className="pt-6">
                <Button
                  href="#contact"
                  variant="primary"
                  size="md"
                  onClick={() => setOpen(false)}
                  className="w-full shadow-[0_8px_24px_-8px_rgba(0,102,255,0.9)] sm:w-auto"
                >
                  Get Started
                </Button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
