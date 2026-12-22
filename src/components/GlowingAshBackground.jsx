const AshSVG = ({ className, style }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    style={style}
    aria-hidden="true"
  >
    <path d="M12 2C10.5 4 7 8 8.5 12C9.5 14.5 7.5 18 10 21C12.5 24 16 20 18 17C20 14 17.5 10 16 7C14.5 4 13.5 0 12 2Z" />
  </svg>
);

const colors = [
  'text-stone-600 opacity-40',
  'text-gray-400 opacity-60',
  'text-red-500 drop-shadow-[0_0_8px_rgba(239,68,68,0.8)] opacity-90',
  'text-amber-500 drop-shadow-[0_0_10px_rgba(245,158,11,0.9)] opacity-90',
];

const MAX_PARTICLES = 40;

const particles = Array.from({ length: MAX_PARTICLES }, (_, i) => ({
  id: i,
  colorClass: colors[Math.floor(Math.random() * colors.length)],
  size: Math.random() * 18 + 6,
  left: `${Math.random() * 100}%`,
  top: `${Math.random() * 100}%`,
  duration: `${Math.random() * 8 + 6}s`,
  delay: `${Math.random() * 5}s`,
  rotate: `${Math.random() * 360}deg`,
}));

const GlowingAshBackground = ({
  count = MAX_PARTICLES,
  className = '',
}) => {
  const visibleParticles = particles.slice(0, Math.min(count, MAX_PARTICLES));

  return (
    <div
      className={`absolute inset-0 overflow-hidden pointer-events-none z-0 ${className}`}
      aria-hidden="true"
    >
      {visibleParticles.map((p) => (
        <div
          key={p.id}
          className={`absolute animate-ash-float ${p.colorClass}`}
          style={{
            left: p.left,
            top: p.top,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDuration: p.duration,
            animationDelay: p.delay,
          }}
        >
          <AshSVG
            className="w-full h-full"
            style={{ transform: `rotate(${p.rotate})` }}
          />
        </div>
      ))}
    </div>
  );
};

export default GlowingAshBackground;