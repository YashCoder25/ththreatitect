import { useEffect } from 'react';
import Button from '../components/ui/Button';
import BackgroundGlow from '../components/ui/BackgroundGlow';
import ScrambleText from '../components/ui/ScrambleText';

export default function NotFound() {
  useEffect(() => {
    document.title = 'Page not found — Threatitect';
  }, []);

  return (
    <main className="on-navy relative grid min-h-[100svh] place-items-center overflow-hidden bg-navy px-6 text-snow/80 text-center">
      <BackgroundGlow />
      <div className="relative">
        <h1 className="font-display text-7xl font-bold sm:text-9xl"><ScrambleText text="404" /></h1>
        <p className="mt-4 text-lg">This page doesn’t exist. It may have moved.</p>
        <Button href={import.meta.env.BASE_URL} className="mt-8">Go to the homepage</Button>
      </div>
    </main>
  );
}
