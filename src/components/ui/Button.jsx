const base =
  'gap-2 font-semibold transition-all duration-300';
// Shared variants keep link CTAs and interactive controls within one system.
const variants = {
  primary: 'inline-flex items-center justify-center rounded-full bg-cobalt text-snow shadow-[0_10px_30px_-10px_rgba(0,102,255,0.8)] hover:-translate-y-0.5 hover:bg-cobalt-dark',
  light: 'inline-flex items-center justify-center rounded-full bg-snow text-navy shadow-[0_12px_40px_-12px_rgba(255,255,255,0.5)] hover:-translate-y-0.5 hover:bg-ice',
  glass: 'inline-flex items-center justify-center rounded-full border border-snow/25 bg-snow/10 text-snow backdrop-blur-md hover:bg-snow/20',
  chip: 'inline-flex items-center justify-center rounded-full border border-snow/25 bg-navy/80 text-snow backdrop-blur-md hover:border-snow/60 hover:bg-navy',
  link: 'inline-flex items-center rounded-full text-cobalt hover:text-cobalt-dark hover:underline underline-offset-4',
  control: 'transition-colors',
};
const sizes = {
  md: 'px-6 py-3.5 text-sm',
  sm: 'px-4 py-2 text-xs',
  none: '',
};

export default function Button({ href, variant = 'primary', size = 'md', className = '', children, ...props }) {
  const classes = `${base} ${sizes[size]} ${variants[variant]} ${className}`;
  return href ? (
    <a href={href} className={classes} {...props}>{children}</a>
  ) : (
    <button className={classes} {...props}>{children}</button>
  );
}
