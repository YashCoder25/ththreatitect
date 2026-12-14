import { useEffect } from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import ScrollProgress from '../components/layout/ScrollProgress';
import Hero from '../components/sections/Hero';
import ThreatFilm from '../components/sections/ThreatFilm';
import About from '../components/sections/About';
import Solutions from '../components/sections/Solutions';
import Features from '../components/sections/Features';
import Workflow from '../components/sections/Workflow';
import Technology from '../components/sections/Technology';
import CallToAction from '../components/sections/CallToAction';
import Contact from '../components/sections/Contact';

export default function Home({ ready }) {
  // Honour deep links such as /#contact once the sections exist.
  useEffect(() => {
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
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
        <ThreatFilm />
        <About />
        <Solutions />
        <Features />
        <Workflow />
        <Technology />
        <CallToAction />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
