import Button from '../ui/Button';
import Reveal from '../ui/Reveal';
import Mark from '../layout/Mark';

export default function CallToAction() {
  return (
    <section aria-labelledby="cta-heading" className="on-navy overflow-hidden bg-navy py-20 text-snow/80">
      <Reveal className="container-x relative text-center">
        <Mark onDark className="mx-auto mb-8 h-12 w-auto" />
        <h2 id="cta-heading" className="text-3xl font-semibold sm:text-5xl">Your security journey starts here.</h2>
        <p className="mt-4 text-lg">Build a stronger security foundation with Threatitect.</p>
        <Button href="#contact" className="mt-8">Talk to us</Button>
      </Reveal>
    </section>
  );
}
