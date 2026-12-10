export default function Section({ id, title, intro, children, className = '' }) {
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className={`relative py-24 sm:py-32 ${className}`}>
      <div className="container-x">
        <header className="mb-12 max-w-2xl sm:mb-16">
          <h2 id={headingId} className="text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">
            {title}
          </h2>
          {intro && <p className="mt-5 text-lg leading-relaxed text-mist">{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}
