export default function BackgroundGlow() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute -left-1/4 -top-1/4 h-[60vmax] w-[60vmax] animate-drift rounded-full bg-cobalt/20 blur-[120px]" />
      <div className="absolute -right-1/4 top-1/4 h-[50vmax] w-[50vmax] animate-drift rounded-full bg-cobalt/15 blur-[120px] [animation-delay:-9s]" />
      {/* Fine grid evokes a network map without competing with the type */}
      <div
        className="absolute inset-0 opacity-[0.07] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
        style={{
          backgroundImage:
            'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
          backgroundSize: '56px 56px',
        }}
      />
    </div>
  );
}
