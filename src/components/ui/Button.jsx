const base =
  'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all duration-300';
const variants = {
  primary: 'bg-signal-gradient text-ink-950 shadow-[0_8px_30px_-8px_rgba(91,231,255,0.6)] hover:-translate-y-0.5 hover:shadow-[0_14px_40px_-8px_rgba(124,108,255,0.7)]',
  ghost: 'glass text-white hover:border-signal/50 hover:bg-white/[0.07]',
};

export default function Button({ href, variant = 'primary', className = '', children, ...props }) {
  const classes = `${base} ${variants[variant]} ${className}`;
  return href ? (
    <a href={href} className={classes} {...props}>{children}</a>
  ) : (
    <button className={classes} {...props}>{children}</button>
  );
}
