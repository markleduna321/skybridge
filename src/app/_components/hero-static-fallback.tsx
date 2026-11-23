/** Static artwork shown before WebGL loads, below 768px, or when WebGL is unavailable. */
export function HeroStaticFallback() {
  const dots: { x: number; y: number; r: number }[] = [];
  for (let row = -6; row <= 6; row += 1) {
    const y = 240 + row * 30;
    const half = Math.sqrt(Math.max(0, 180 * 180 - (row * 30) ** 2));
    for (let x = 320 - half + 12; x < 320 + half - 6; x += 26) {
      const depth = 1 - Math.abs(x - 320) / (half || 1);
      dots.push({ x, y, r: 1.4 + depth * 1.6 });
    }
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 640 480"
      className="h-full w-full"
      fill="none"
    >
      <defs>
        <radialGradient id="globe-fill" cx="42%" cy="38%">
          <stop stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#E8EFFE" />
        </radialGradient>
        <radialGradient id="globe-glow">
          <stop offset=".7" stopColor="#1D4ED8" stopOpacity=".14" />
          <stop offset="1" stopColor="#1D4ED8" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="arc-line" x1="150" x2="500" y1="300" y2="140">
          <stop stopColor="#1D4ED8" stopOpacity=".35" />
          <stop offset=".5" stopColor="#1D4ED8" />
          <stop offset="1" stopColor="#1D4ED8" stopOpacity=".35" />
        </linearGradient>
      </defs>
      <circle cx="320" cy="240" r="230" fill="url(#globe-glow)" />
      <circle cx="320" cy="240" r="180" fill="url(#globe-fill)" stroke="#1D4ED8" strokeOpacity=".15" />
      <g fill="#1D4ED8" fillOpacity=".38">
        {dots.map((dot) => (
          <circle key={`${dot.x}-${dot.y}`} cx={dot.x} cy={dot.y} r={dot.r} />
        ))}
      </g>
      <ellipse cx="320" cy="240" rx="250" ry="70" stroke="#D4AF37" strokeOpacity=".45" transform="rotate(-14 320 240)" />
      <path d="M392 300C380 200 250 130 200 170" stroke="url(#arc-line)" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M392 300C450 210 470 150 430 130" stroke="url(#arc-line)" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M200 170C260 90 380 80 430 130" stroke="url(#arc-line)" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="300" cy="150" r="5" fill="#D4AF37" />
      <circle cx="452" cy="200" r="5" fill="#D4AF37" />
      {[
        { x: 392, y: 300, label: "Philippines", dx: 14, dy: 22 },
        { x: 200, y: 170, label: "USA", dx: -46, dy: -12 },
        { x: 430, y: 130, label: "Europe", dx: 14, dy: -10 },
      ].map((node) => (
        <g key={node.label}>
          <circle cx={node.x} cy={node.y} r="16" fill="#1D4ED8" fillOpacity=".12" />
          <circle cx={node.x} cy={node.y} r="6.5" fill="#1D4ED8" stroke="#fff" strokeWidth="2" />
          <text
            x={node.x + node.dx}
            y={node.y + node.dy}
            fill="#0F295C"
            fontFamily="sans-serif"
            fontSize="13"
            fontWeight="600"
          >
            {node.label}
          </text>
        </g>
      ))}
    </svg>
  );
}
