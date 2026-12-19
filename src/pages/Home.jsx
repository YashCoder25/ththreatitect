import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import ScrollProgress from '../components/layout/ScrollProgress';
import Hero from '../components/sections/Hero';
import About from '../components/sections/About';
import ThreatDefense from '../components/sections/ThreatDefense';
import Solutions from '../components/sections/Solutions';
import Features from '../components/sections/Features';
import Workflow from '../components/sections/Workflow';
import Technology from '../components/sections/Technology';
import CallToAction from '../components/sections/CallToAction';
import Contact from '../components/sections/Contact';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export default function Home({ ready }) {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
      return;
    }

    const lenis = new Lenis({
      lerp: 0.085,
      wheelMultiplier: 0.92,
      smoothWheel: true,
      touchMultiplier: 1.15,
      autoRaf: false,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    document.fonts?.ready?.then(() => ScrollTrigger.refresh());

    // Lenis also honours the CSS scroll-padding-top (5.5rem), so on phones, where the nav is
    // short and sections already have top padding, the extra -72 left a large blank gap.
    const anchorOffset = () => (window.matchMedia('(max-width: 639px)').matches ? 0 : -72);

    const onAnchorClick = (e) => {
      const anchor = e.target.closest?.('a[href^="#"]');
      if (!anchor) return;
      const hash = anchor.getAttribute('href');
      if (!hash || hash === '#') return;
      const target = document.getElementById(hash.slice(1));
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: anchorOffset() });
      history.replaceState(null, '', hash);
    };
    document.addEventListener('click', onAnchorClick);

    if (location.hash) {
      const initial = document.getElementById(location.hash.slice(1));
      if (initial) lenis.scrollTo(initial, { immediate: true, offset: anchorOffset() });
    }

    return () => {
      document.removeEventListener('click', onAnchorClick);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-navy">
        Skip to content
      </a>
      <ScrollProgress />
      <Navbar />
      <main id="main">
        <Hero ready={ready} />
        <ThreatDefense />
        <Features />
        <Solutions />
        <Workflow />
        <About />
        <Technology />
        <CallToAction />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
