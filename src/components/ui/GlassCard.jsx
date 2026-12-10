import { useCallback } from 'react';

/** Glass panel with a soft spotlight that follows the pointer. */
export default function GlassCard({ as: Tag = 'div', className = '', children, ...props }) {
  const onMove = useCallback((e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`);
  }, []);

  return (
    <Tag
      onPointerMove={onMove}
      className={`glass group relative overflow-hidden rounded-[1.75rem] transition-all duration-500 hover:-translate-y-1 hover:border-white/20 ${className}`}
      {...props}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: 'radial-gradient(420px circle at var(--x) var(--y), rgba(91,231,255,0.12), transparent 60%)' }}
      />
      <div className="relative">{children}</div>
    </Tag>
  );
}
