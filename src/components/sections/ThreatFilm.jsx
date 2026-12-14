import { useEffect, useRef } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import film from '../../assets/threat-film.mp4';
import poster from '../../assets/threat-film-poster.jpg';
import Section from '../ui/Section';

/** Original film, rendered by scripts/make_film.py. Plays muted in view; sound is opt-in. */
export default function ThreatFilm() {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.55 });
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    if (inView) ref.current.play().catch(() => {});
    else ref.current.pause();
  }, [inView, reduce]);

  return (
    <Section id="film" className="on-navy bg-navy text-snow/80" title="How an ordinary day becomes a breach."
      intro="A 44-second film: a phishing email, a stolen password, locked files and leaked data, then how we help at each point.">
      <video ref={ref} src={film} poster={poster} muted loop playsInline controls preload="metadata"
        aria-label="Threatitect film about everyday cyber threats" style={{ maxWidth: 'max(20rem, calc((100svh - 9rem) * 16 / 9))' }}
        className="mx-auto aspect-video w-full rounded-2xl border border-snow/15 bg-navy-950 shadow-[0_40px_90px_-40px_rgba(0,102,255,0.7)]" />
      <details className="mt-4 text-sm">
        <summary className="cursor-pointer text-snow">Read what the film shows</summary>
        <p className="mt-3 max-w-3xl leading-relaxed">
          A fake bank email asks the reader to verify an account. The stolen password is used from an unknown device at 2:14 AM.
          Ransomware locks company files. Company data is listed for sale. Threatitect answers with VAPT, 24/7 SOC monitoring,
          darkweb intelligence, secure development, ISO 27001 and SOC 2 readiness, and virtual CISO services.
          All scenarios are illustrative.
        </p>
      </details>
    </Section>
  );
}
