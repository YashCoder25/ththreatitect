export default function Section({ id, title, intro, children, className = '' }) {
  const headingId = `${id}-heading`;
  const indices = { about: '01', skills: '02', projects: '03', experience: '04', contact: '05' };
  return (
    <section id={id} aria-labelledby={headingId} className={`relative py-24 sm:py-32 ${className}`}>
      <div className="container-x">
        <header className="mb-14 grid gap-5 border-t border-white/[0.08] pt-6 sm:mb-20 sm:grid-cols-[5rem_1fr]">
          <span className="font-mono text-xs font-medium tracking-[0.28em] text-signal">/{indices[id] ?? '00'}</span>
          <div className="max-w-2xl">
            <h2 id={headingId} className="text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">
              {title}
            </h2>
            {intro && <p className="mt-5 text-lg leading-relaxed text-mist">{intro}</p>}
          </div>
        </header>
        {children}
      </div>
    </section>
  );
}
