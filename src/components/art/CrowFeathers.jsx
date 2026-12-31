import { useId } from "react";

/* ───────── شكل الريشة (مصدر واحد للجناح والريش العائم) ───────── */

const profiles = {
  primary: (t) =>
    Math.sin(Math.PI * t ** 0.78) ** 0.75 *
    (1 - 0.42 * Math.min(1, Math.max(0, (t - 0.52) / 0.16))),
  secondary: (t) => Math.sin(Math.PI * t ** 1.25) ** 0.5,
  covert: (t) => Math.sin(Math.PI * t ** 1.05) ** 0.65,
};

const STEPS = 24;
const f = (n) => n.toFixed(1);

function buildFeather(len, width, bend, type, tear) {
  const spine = (t) => [
    2 * (1 - t) * t * (-bend * 0.35) + t * t * bend,
    -len * (2 * (1 - t) * t * 0.52 + t * t),
  ];
  const tearStep = tear ? Math.round(tear * STEPS) : -1;

  const edge = (side) =>
    Array.from({ length: STEPS + 1 }, (_, i) => {
      const t = i / STEPS;
      const torn = side > 0 && i === tearStep;
      const [x, y] = spine(torn ? t - 0.09 : t);
      const w = t >= 1 ? 0 : width * (side < 0 ? 0.68 : 1.08) * profiles[type](t);
      return [x + side * w * (torn ? 0.2 : 1), y];
    });

  const line = (points) => points.map(([x, y]) => `L ${f(x)} ${f(y)}`).join(" ");
  const left = edge(-1);
  const right = edge(1);
  const center = Array.from({ length: STEPS + 1 }, (_, i) => spine(i / STEPS));

  let barbs = "";
  for (let i = 3; i < STEPS - 3; i += 2) {
    const [x, y] = spine(i / STEPS);
    for (const points of [left, right]) {
      if (i + 2 === tearStep) continue;
      const [ex, ey] = points[i + 2];
      barbs += `M ${f(x)} ${f(y)} Q ${f((x + ex) / 2)} ${f(y - 4)} ${f(x + (ex - x) * 0.85)} ${f(ey)} `;
    }
  }

  return {
    outline: `M 0 0 ${line(left)} ${line([...right].reverse())} Z`,
    sheen: `M 0 0 ${line(right)} ${line([...center].reverse())} Z`,
    shaft: `M 0 0 ${line(center.slice(0, -1))}`,
    barbs,
  };
}

/* ───────── الألوان ───────── */

const useSvgId = () => useId().replace(/:/g, "");

const Gradient = ({ id, stops, x2 = 0, y2 = 0 }) => (
  <linearGradient id={id} x1="0" y1="1" x2={x2} y2={y2}>
    {stops.map(([offset, color, opacity = 1]) => (
      <stop key={offset} offset={offset} stopColor={color} stopOpacity={opacity} />
    ))}
  </linearGradient>
);

const Defs = ({ id }) => (
  <defs>
    <Gradient id={`${id}-outer`} stops={[[0, "#1d1a26"], [0.55, "#0c0b11"], [1, "#030305"]]} />
    <Gradient id={`${id}-mid`} stops={[[0, "#3a1420"], [0.45, "#14111b"], [1, "#07070b"]]} />
    <Gradient id={`${id}-top`} stops={[[0, "#56172a"], [0.55, "#1c121c"], [1, "#0b0a10"]]} />
    <Gradient id={`${id}-sheen`} x2={1} stops={[[0.1, "#2a2f6b", 0], [0.55, "#4b4f9e", 0.38], [0.9, "#6a3f86", 0.05]]} />
    <Gradient id={`${id}-shaft`} stops={[[0, "#d9334f"], [0.7, "#4d2233"], [1, "#4d2233", 0.2]]} />
  </defs>
);

const Shape = ({ shape, id, fill, rim }) => (
  <>
    <path d={shape.outline} fill={`url(#${id}-${fill})`} stroke={rim} strokeWidth="1.2" strokeLinejoin="round" />
    <path d={shape.sheen} fill={`url(#${id}-sheen)`} />
    <path d={shape.barbs} stroke="#8d86b8" strokeWidth="0.7" opacity="0.22" />
    <path d={shape.shaft} stroke={`url(#${id}-shaft)`} strokeWidth="2.2" strokeLinecap="round" />
  </>
);

/* ───────── الجناح: [angle, len, width, bend, tear] ───────── */

const layers = [
  {
    type: "primary",
    fill: "outer",
    rim: "#5b2338",
    feathers: [
      [-121, 262, 25, -34, 0.46],
      [-112, 338, 27, -30],
      [-102, 392, 29, -24, 0.38],
      [-92, 425, 31, -16],
      [-82, 418, 33, -6, 0.55],
      [-72, 390, 34, 6],
      [-62, 352, 35, 14, 0.42],
      [-52, 308, 35, 20],
    ],
  },
  {
    type: "secondary",
    fill: "mid",
    rim: "#7c2a40",
    feathers: [
      [-117, 205, 28, -22],
      [-106, 252, 32, -18, 0.6],
      [-94, 278, 34, -10],
      [-82, 292, 36, -4],
      [-69, 278, 36, 8, 0.5],
      [-56, 252, 35, 14],
      [-43, 222, 33, 20],
      [-30, 184, 29, 24, 0.66],
    ],
  },
  {
    type: "covert",
    fill: "top",
    rim: "#94304a",
    feathers: [
      [-114, 142, 23, -12],
      [-101, 174, 26, -14],
      [-88, 160, 27, -4, 0.55],
      [-75, 184, 28, 2],
      [-62, 164, 27, 10],
      [-49, 172, 27, 8],
      [-36, 142, 25, 16],
      [-22, 118, 22, 14],
    ],
  },
  {
    type: "covert",
    fill: "top",
    rim: "#b23a55",
    feathers: [
      [-108, 82, 17, -8],
      [-89, 102, 19, -4],
      [-70, 92, 20, 6],
      [-52, 104, 20, 4],
      [-33, 80, 18, 10],
    ],
  },
];

// ريش متساقط حول الجناح: [x, y, rotate, len, delay]
const falling = [
  [70, 190, -64, 74, 0],
  [215, 10, 28, 52, -3],
  [20, 420, -108, 46, -5],
  [660, 160, 36, 58, -2],
  [190, 540, -140, 40, -6],
];

export const WingFan = ({ className = "", flip = false, scatter = true }) => {
  const id = useSvgId();

  return (
    <svg viewBox="-100 -100 820 700" fill="none" className={className} aria-hidden="true">
      <Defs id={id} />
      <style>{`
        @keyframes ${id}-drift { 50% { transform: translate(-14px, 24px) rotate(9deg); } }
        .${id}-drift { animation: ${id}-drift 8s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
        @media (prefers-reduced-motion: reduce) { .${id}-drift { animation: none; } }
      `}</style>
      <g transform={flip ? "translate(620 0) scale(-1 1)" : undefined}>
        <g transform="translate(530 445)">
          {layers.map(({ type, fill, rim, feathers }) =>
            feathers.map(([angle, len, width, bend, tear]) => (
              <g key={`${type}${len}${angle}`} transform={`rotate(${angle})`}>
                <Shape shape={buildFeather(len, width, bend, type, tear)} id={id} fill={fill} rim={rim} />
              </g>
            ))
          )}
        </g>
        <path
          d="M 556 436 C 520 405 470 396 432 372 C 446 408 476 436 514 456 C 532 466 552 458 556 436 Z"
          fill="#0b090f"
          stroke="#6d2639"
          strokeWidth="1.5"
        />

        {scatter &&
          falling.map(([x, y, rotate, len, delay]) => (
            <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
              <g className={`${id}-drift`} style={{ animationDelay: `${delay}s` }}>
                <g transform={`rotate(${rotate})`}>
                  <Shape
                    shape={buildFeather(len, len * 0.14, len * 0.2, "primary", 0.45)}
                    id={id}
                    fill="mid"
                    rim="#8c2c45"
                  />
                </g>
              </g>
            </g>
          ))}
      </g>
    </svg>
  );
};

/* ───────── ريشة منفردة + الريش العائم ───────── */

const loneShape = buildFeather(280, 38, 26, "primary", 0.45);

export const Feather = ({ className = "" }) => {
  const id = useSvgId();

  return (
    <svg viewBox="-60 -290 120 295" fill="none" className={className} aria-hidden="true">
      <Defs id={id} />
      <Shape shape={loneShape} id={id} fill="top" rim="#94304a" />
    </svg>
  );
};

const featherSets = {
  hero: [
    { left: "51%", top: "17%", width: 22, rotate: 24, duration: 21, delay: -7, opacity: 0.5 },
    { left: "94%", top: "39%", width: 28, rotate: 48, duration: 25, delay: -13, opacity: 0.6 },
    { left: "53%", top: "79%", width: 24, rotate: 62, duration: 27, delay: -17, opacity: 0.5 },
  ],
  about: [
    { left: "4%", top: "24%", width: 23, rotate: -35, duration: 24, delay: -8, opacity: 0.45 },
    { left: "91%", top: "18%", width: 27, rotate: 42, duration: 27, delay: -15, opacity: 0.5 },
    { left: "78%", top: "78%", width: 19, rotate: -18, duration: 22, delay: -5, opacity: 0.4 },
  ],
  projects: [
  { left: "6%", top: "12%", width: 22, rotate: -28, duration: 26, delay: -6, opacity: 0.4 },
  { left: "92%", top: "64%", width: 26, rotate: 52, duration: 23, delay: -11, opacity: 0.45 },
],
};

export const FloatingFeathers = ({ variant = "hero", className = "" }) => (
  <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
    {(featherSets[variant] || featherSets.hero).map((item) => (
      <div
        key={`${item.left}-${item.top}`}
        className="feather-drift absolute"
        style={{
          left: item.left,
          top: item.top,
          width: item.width,
          opacity: item.opacity,
          "--rot": `${item.rotate}deg`,
          animationDuration: `${item.duration}s`,
          animationDelay: `${item.delay}s`,
        }}
      >
        <Feather className="block h-auto w-full" />
      </div>
    ))}
  </div>
);