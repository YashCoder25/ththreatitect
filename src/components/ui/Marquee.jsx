/** Slow service ticker. Decorative: the same services are listed in Solutions. */
export default function Marquee({ items }) {
  const loop = [...items, ...items];
  return (
    <div aria-hidden="true" className="relative border-t border-snow/10 py-5 [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
      <div className="flex w-max animate-marquee gap-10 motion-reduce:animate-none">
        {loop.map((t, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap font-display text-sm font-medium text-snow/70">
            {t}
            <svg viewBox="0 0 10 10" className="h-2 w-2 text-cobalt"><path d="M5 0l5 5-5 5-5-5z" fill="currentColor" /></svg>
          </span>
        ))}
      </div>
    </div>
  );
}
