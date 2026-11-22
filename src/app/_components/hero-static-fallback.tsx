export function HeroStaticFallback() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 640 480"
      className="h-full w-full"
      fill="none"
    >
      <defs>
        <linearGradient id="bridge-line" x1="89" x2="564" y1="339" y2="124">
          <stop stopColor="#1D4ED8" stopOpacity=".15" />
          <stop offset=".52" stopColor="#1D4ED8" />
          <stop offset="1" stopColor="#D4AF37" stopOpacity=".75" />
        </linearGradient>
        <radialGradient id="bridge-glow">
          <stop stopColor="#1D4ED8" stopOpacity=".18" />
          <stop offset="1" stopColor="#1D4ED8" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="336" cy="235" r="205" fill="url(#bridge-glow)" />
      <path
        d="M75 332C160 326 172 174 276 176s116 124 198 88 59-109 104-135"
        stroke="url(#bridge-line)"
        strokeWidth="2"
      />
      <path
        d="M83 360c92-4 107-87 195-96s131 48 199 30 85-54 101-96"
        stroke="#1D4ED8"
        strokeOpacity=".25"
        strokeWidth="1"
      />
      <path d="M117 293 278 176m0 0 115 88m0 0 185-135" stroke="#1D4ED8" strokeOpacity=".18" />
      <circle cx="117" cy="293" r="7" fill="#1D4ED8" />
      <circle cx="278" cy="176" r="9" fill="#D4AF37" />
      <circle cx="393" cy="264" r="7" fill="#1D4ED8" />
      <circle cx="578" cy="129" r="8" fill="#D4AF37" />
      <circle cx="117" cy="293" r="18" stroke="#1D4ED8" strokeOpacity=".2" />
      <circle cx="278" cy="176" r="22" stroke="#D4AF37" strokeOpacity=".3" />
      <circle cx="393" cy="264" r="18" stroke="#1D4ED8" strokeOpacity=".2" />
      <circle cx="578" cy="129" r="20" stroke="#D4AF37" strokeOpacity=".25" />
      <g fill="#0F295C" fontFamily="sans-serif" fontSize="12" fontWeight="600">
        <text x="84" y="330">Philippines</text>
        <text x="258" y="145">USA</text>
        <text x="538" y="103">Europe</text>
      </g>
    </svg>
  );
}
