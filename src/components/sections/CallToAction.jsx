import Button from '../ui/Button';
import Reveal from '../ui/Reveal';

export default function CallToAction() {
  return (
    <section aria-labelledby="cta-heading" className="container-x py-16">
      <Reveal className="rounded-3xl border border-signal/40 bg-ink-900 px-6 py-16 text-center">
        <h2 id="cta-heading" className="text-3xl font-semibold sm:text-5xl">Your Security Journey Starts Here.</h2>
        <p className="mt-4 text-lg">Build a stronger security foundation with Threatitect.</p>
        <Button href="#solutions" className="mt-8">Explore Threatitect</Button>
      </Reveal>
    </section>
  );
}
