export default function Section({ id, title, intro, children, split, center, className = '' }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={`py-16 sm:py-28 ${className}`}>
      <div className={`container-x ${split ? 'grid gap-x-12 gap-y-8 lg:grid-cols-2' : ''}`}>
        <header className={`mb-10 max-w-2xl sm:mb-16 ${center ? 'mx-auto text-center' : ''}`}>
          <h2 id={`${id}-heading`} className="text-2xl font-semibold tracking-tight sm:text-3xl lg:text-5xl lg:leading-[1.1]">{title}</h2>
          {intro && <p className="mt-4 text-base leading-relaxed sm:mt-5 sm:text-lg">{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}
