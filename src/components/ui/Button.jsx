const base =
  'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all duration-300';
const variants = {
  primary: 'bg-cobalt text-snow shadow-[0_10px_30px_-10px_rgba(0,102,255,0.8)] hover:-translate-y-0.5 hover:bg-cobalt-dark',
  ghost: 'border border-navy/20 text-navy hover:border-cobalt hover:text-cobalt',
  onDark: 'border border-snow/35 text-snow hover:border-snow hover:bg-snow/10',
};

export default function Button({ href, variant = 'primary', className = '', children, ...props }) {
  const classes = `${base} ${variants[variant]} ${className}`;
  return href ? (
    <a href={href} className={classes} {...props}>{children}</a>
  ) : (
    <button className={classes} {...props}>{children}</button>
  );
}
