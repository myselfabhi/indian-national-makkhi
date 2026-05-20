export function TricolorStrip({ className = "" }: { className?: string }) {
  return (
    <div className={`flex w-full overflow-hidden ${className}`} aria-hidden>
      <div className="flex-1 h-full bg-saffron" />
      <div className="flex-1 h-full bg-khadi-200" />
      <div className="flex-1 h-full bg-india-green" />
    </div>
  );
}

export function ChakraGlyph({ size = 18, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={`inline-block ${className}`}
      aria-hidden
    >
      <circle cx="50" cy="50" r="44" fill="none" stroke="currentColor" strokeWidth="3" />
      <circle cx="50" cy="50" r="6" fill="currentColor" />
      {Array.from({ length: 24 }).map((_, i) => {
        const a = (i * Math.PI * 2) / 24;
        const x1 = 50 + Math.cos(a) * 8;
        const y1 = 50 + Math.sin(a) * 8;
        const x2 = 50 + Math.cos(a) * 44;
        const y2 = 50 + Math.sin(a) * 44;
        return (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth="1.5" />
        );
      })}
    </svg>
  );
}
