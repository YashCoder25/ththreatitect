/** Slow service ticker. Decorative: the same services are listed in Solutions. */
export default function Marquee({ items }) {
  const loop = [...items, ...items];
  return (
    <div aria-hidden="true" className="relative border-t border-snow/10 py-3.5 [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)] sm:py-5">
      <div className="flex w-max animate-marquee gap-7 motion-reduce:animate-none sm:gap-10">
        {loop.map((t, i) => (
          <span key={i} className="flex items-center gap-7 whitespace-nowrap font-display text-xs font-medium text-snow/60 sm:gap-10 sm:text-sm">
            {t}
            <svg viewBox="0 0 10 10" className="h-1.5 w-1.5 text-cobalt sm:h-2 sm:w-2"><path d="M5 0l5 5-5 5-5-5z" fill="currentColor" /></svg>
          </span>
        ))}
      </div>
    </div>
  );
}
