import Mark from './Mark';

export default function Logo({ onDark = false, className = '' }) {
  return (
    <a href="#top" className={`flex items-center gap-3 ${className}`} aria-label="Threatitect, back to top">
      <Mark onDark={onDark} className="h-6 w-auto" />
      <span className={`font-display text-sm font-semibold uppercase tracking-[0.22em] ${onDark ? 'text-snow' : 'text-navy'}`}>
        Threat<span className={onDark ? 'text-sky' : 'text-cobalt'}>itect</span>
      </span>
    </a>
  );
}
