export default function Section({ id, title, intro, children, split, center, className = '' }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={`py-20 sm:py-28 ${className}`}>
      <div className={`container-x ${split ? 'grid gap-x-12 lg:grid-cols-2' : ''}`}>
        <header className={`mb-14 max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
          <h2 id={`${id}-heading`} className="text-3xl font-semibold tracking-tight sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">{title}</h2>
          {intro && <p className="mt-5 text-lg leading-relaxed">{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}
