import { useId } from "react"

// Original concentric geometric artwork (rings, ticks, markers and star lines).
// Inspired by mystical circle patterns, but it is not a copy of any character's emblem.
// Pure SVG, colours are literal so it works anywhere.
const CX = 300
const CY = 300
const GLOW = "#ff304f"
const LIGHT = "#ff647a"

const polar = (r, deg) => {
  const a = ((deg - 90) * Math.PI) / 180
  return [+(CX + r * Math.cos(a)).toFixed(2), +(CY + r * Math.sin(a)).toFixed(2)]
}

const ticks = Array.from({ length: 120 }, (_, i) => {
  const long = i % 5 === 0
  const [x1, y1] = polar(long ? 257 : 262, i * 3)
  const [x2, y2] = polar(270, i * 3)
  return { x1, y1, x2, y2, long }
})

const dots = Array.from({ length: 36 }, (_, i) => polar(244, i * 10))

const diamonds = Array.from({ length: 12 }, (_, i) => ({
  p: polar(226, i * 30),
  deg: i * 30 + 45,
}))

// {8/3} star: every point joined to the third one after it
const star = (r, offset = 0) => {
  const pts = Array.from({ length: 8 }, (_, i) => polar(r, i * 45 + offset))
  return pts.map((p, i) => [p, pts[(i + 3) % 8]])
}
const outerStar = star(196)
const innerStar = star(150, 22.5)

const arc = (r, from, to) => {
  const [x1, y1] = polar(r, from)
  const [x2, y2] = polar(r, to)
  return `M${x1} ${y1} A${r} ${r} 0 0 1 ${x2} ${y2}`
}
const arcs = [10, 130, 250].map((s) => arc(214, s, s + 46))

const runes = [
  "ᚠ", "ᚢ", "ᚦ", "ᚨ",
  "ᚪ", "ᚬ", "ᚮ", "ᚰ",
  "ᚲ", "ᚴ", "ᚶ", "ᚸ",
  "ᚺ", "ᚼ", "ᚾ", "ᛁ",
];

const runePositions = runes.map((char, i) => {
  const angle = i * (360 / runes.length) + 11.25;
  const [x, y] = polar(264, angle);

  return {
    char,
    x,
    y,
    angle,
  };
});

export const SigilRings = ({ className = "", animated = true }) => {
  const id = useId().replace(/:/g, "")
  return (
    <svg
      viewBox="0 0 600 600"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id={`${id}-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor={GLOW} stopOpacity="0.22" />
          <stop offset="0.55" stopColor={GLOW} stopOpacity="0.07" />
          <stop offset="1" stopColor={GLOW} stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx={CX} cy={CY} r="295" fill={`url(#${id}-glow)`} />

      {/* static rings */}
      <g fill="none" stroke={GLOW}>
        <circle cx={CX} cy={CY} r="292" strokeWidth="1" strokeOpacity="0.4" />
        <circle cx={CX} cy={CY} r="277" strokeWidth="0.6" strokeOpacity="0.3" />
        <circle cx={CX} cy={CY} r="252" strokeWidth="0.8" strokeOpacity="0.28" strokeDasharray="2 9" />
        <circle cx={CX} cy={CY} r="236" strokeWidth="0.6" strokeOpacity="0.22" />
        <circle cx={CX} cy={CY} r="206" strokeWidth="1" strokeOpacity="0.3" />
        <circle cx={CX} cy={CY} r="198" strokeWidth="0.5" strokeOpacity="0.2" />
        <circle cx={CX} cy={CY} r="124" strokeWidth="0.8" strokeOpacity="0.24" />
        <circle cx={CX} cy={CY} r="116" strokeWidth="0.5" strokeOpacity="0.2" />
      </g>
      
{/* Runes around the outer ring */}
<g
  fill={LIGHT}
  textAnchor="middle"
  dominantBaseline="central"
  fontSize="16"
  fontFamily="serif"
  fontWeight="normal"
>
  {runePositions.map((rune, i) => (
    <text
      key={i}
      x={rune.x}
      y={rune.y}
      opacity="0.72"
      transform={`rotate(${rune.angle}, ${rune.x}, ${rune.y})`}
    >
      {rune.char}
    </text>
  ))}
</g>

      {/* ticks and dots: slow clockwise */}
      <g className={animated ? "sigil-cw" : undefined}>
        <g stroke={LIGHT} strokeLinecap="round">
          {ticks.map((t, i) => (
            <line
              key={i}
              x1={t.x1}
              y1={t.y1}
              x2={t.x2}
              y2={t.y2}
              strokeWidth={t.long ? 1.1 : 0.6}
              strokeOpacity={t.long ? 0.55 : 0.3}
            />
          ))}
        </g>
        <g fill={LIGHT} fillOpacity="0.4">
          {dots.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="1.1" />
          ))}
        </g>
      </g>

      {/* markers, arcs and star lines: slow counter-clockwise */}
      <g className={animated ? "sigil-ccw" : undefined}>
        <g fill="none" stroke={GLOW}>
          {arcs.map((d, i) => (
            <path key={i} d={d} strokeWidth="2.4" strokeOpacity="0.5" strokeLinecap="round" />
          ))}
          {diamonds.map(({ p, deg }, i) => (
            <rect
              key={i}
              x="-3.5"
              y="-3.5"
              width="7"
              height="7"
              strokeWidth="0.9"
              strokeOpacity="0.55"
              transform={`translate(${p[0]} ${p[1]}) rotate(${deg})`}
            />
          ))}
          {outerStar.map(([a, b], i) => (
            <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} strokeWidth="0.7" strokeOpacity="0.3" />
          ))}
        </g>
      </g>

      {/* inner star: static */}
      <g fill="none" stroke={GLOW}>
        {innerStar.map(([a, b], i) => (
          <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} strokeWidth="0.6" strokeOpacity="0.22" />
        ))}
      </g>
    </svg>
  )
}
