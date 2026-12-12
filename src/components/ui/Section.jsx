export default function Section({ id, title, intro, children, split, className = '' }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={`py-20 sm:py-28 ${className}`}>
      <div className={`container-x ${split ? 'grid gap-x-12 lg:grid-cols-2' : ''}`}>
        <header className="mb-12 max-w-2xl">
          <h2 id={`${id}-heading`} className="text-3xl font-semibold tracking-tight sm:text-5xl">{title}</h2>
          {intro && <p className="mt-5 text-lg leading-relaxed">{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}
