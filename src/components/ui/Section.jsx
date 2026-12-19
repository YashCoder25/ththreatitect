export default function Section({ id, title, intro, children, split, center, className = '' }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={`py-14 sm:py-24 lg:py-28 ${className}`}>
      <div className={`container-x ${split ? 'grid gap-x-12 gap-y-8 lg:grid-cols-2' : ''}`}>
        <header className={`${split ? 'mb-0' : 'mb-8 sm:mb-14 lg:mb-16'} max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
          <h2 id={`${id}-heading`} className="text-[1.65rem] font-semibold leading-[1.18] tracking-tight sm:text-3xl lg:text-5xl lg:leading-[1.1]">{title}</h2>
          {intro && <p className="mt-3.5 text-[0.95rem] leading-relaxed sm:mt-5 sm:text-lg">{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}
