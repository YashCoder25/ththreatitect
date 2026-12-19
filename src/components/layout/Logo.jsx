import Mark from './Mark';

export default function Logo({ onDark = false, className = '' }) {
  return (
    <a href="#top" className={`flex items-center gap-2.5 sm:gap-3 ${className}`} aria-label="Threatitect, back to top">
      <Mark onDark={onDark} className="h-5 w-auto shrink-0 sm:h-6" />
      <span className={`font-display text-[0.8rem] font-semibold uppercase tracking-[0.16em] sm:text-sm sm:tracking-[0.22em] ${onDark ? 'text-snow' : 'text-navy'}`}>
        Threat<span className={onDark ? 'text-sky' : 'text-cobalt'}>itect</span>
      </span>
    </a>
  );
}
