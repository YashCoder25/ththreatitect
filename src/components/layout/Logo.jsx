import logo from '../../assets/logo.svg';

export default function Logo({ className = '' }) {
  return (
    <a href="#top" className={`flex items-center gap-2.5 ${className}`} aria-label="Threatitect, back to top">
      <img src={logo} alt="" width="32" height="32" className="h-8 w-8" />
      <span className="font-display text-sm font-semibold uppercase tracking-[0.22em] text-white">Threat<span className="text-signal">itect</span></span>
    </a>
  );
}
