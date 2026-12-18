import { useCallback } from 'react';

/** Glass panel with a soft spotlight that follows the pointer. */
export default function GlassCard({ as: Tag = 'div', interactive = true, className = '', children, ...props }) {
  const onMove = useCallback((e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`);
  }, []);

  return (
    <Tag
      onPointerMove={onMove}
      className={`glass group relative overflow-hidden rounded-3xl ${interactive ? 'transition-[transform,border-color] duration-300 ease-out hover:-translate-y-1 hover:border-cobalt/40' : ''} ${className}`}
      {...props}
    >
      {interactive && <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: 'radial-gradient(420px circle at var(--x) var(--y), rgba(0,102,255,0.08), transparent 60%)' }}
      />}
      <div className="relative">{children}</div>
    </Tag>
  );
}
