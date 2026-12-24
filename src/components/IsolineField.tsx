/**
 * Hero graphic: a field of isolines, like the contours on a weather or air-quality map,
 * converging on the Healthrytix mark. Geometry is deterministic so server and client render identically.
 */
const SIZE = 600;
const CX = 300;
const CY = 300;
const RINGS = 9;

function lerp(a: number, b: number, t: number) {
  return Math.round(a + (b - a) * t);
}

// Neelam-deep (#133863) at the centre blending to jade (#1F7A5C) at the edge.
function ringColour(t: number) {
  return `rgb(${lerp(0x13, 0x1f, t)},${lerp(0x38, 0x7a, t)},${lerp(0x63, 0x5c, t)})`;
}

function ringPath(k: number) {
  const R = 66 + k * 24;
  const steps = 120;
  let d = '';
  for (let i = 0; i <= steps; i++) {
    const th = (i / steps) * Math.PI * 2;
    const r =
      R *
      (1 +
        0.075 * Math.sin(2 * th + 0.6 + k * 0.18) +
        0.045 * Math.sin(3 * th + 1.9 - k * 0.12) +
        0.025 * Math.sin(5 * th + k * 0.35));
    const x = CX + r * Math.cos(th);
    const y = CY + r * Math.sin(th);
    d += `${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return d + 'Z';
}

const rings = Array.from({ length: RINGS }, (_, k) => ({
  d: ringPath(k),
  colour: ringColour(k / (RINGS - 1)),
  emphasis: k === 3 || k === 7,
}));

const labels = [
  { text: 'Heat', x: 470, y: 132 },
  { text: 'Air', x: 92, y: 196 },
  { text: 'Green', x: 488, y: 452 },
  { text: 'Place', x: 128, y: 486 },
];

export function IsolineField() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[540px]">
      <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="h-full w-full" aria-hidden focusable="false">
        {rings.map((ring, i) => (
          <path
            key={i}
            d={ring.d}
            pathLength={1}
            fill="none"
            stroke={ring.colour}
            strokeWidth={ring.emphasis ? 2.25 : 1.1}
            strokeOpacity={ring.emphasis ? 0.95 : 0.55}
            className="isoline"
            style={{ animationDelay: `${120 + i * 90}ms` }}
          />
        ))}
        {labels.map((l, i) => (
          <g key={l.text} className="isoline-label" style={{ animationDelay: `${1100 + i * 120}ms` }}>
            <circle cx={l.x} cy={l.y} r={4} fill="#D97706" />
            <text x={l.x + 10} y={l.y + 5} className="fill-ink font-sans text-[15px] font-medium">
              {l.text}
            </text>
          </g>
        ))}
      </svg>
      <div className="absolute left-1/2 top-1/2 flex h-[26%] w-[26%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-[0_10px_40px_-10px_rgba(19,56,99,0.35)]">
        <img src="/img/healthrytix-mark-128.png" alt="" width={128} height={125} className="h-[68%] w-auto" />
      </div>
    </div>
  );
}
