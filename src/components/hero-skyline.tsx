// Hero artwork: a Marrakech-style skyline on the water, filled with the sunset
// gradient, with the outline of a sun rising behind it.
//
// Everything is drawn in a 400 x 360 box. The skyline is a mask: white shapes
// show the gradient, black shapes (windows, doors, water lines) cut it away.

const BASE = 292; // y of the waterline the buildings stand on

function merlons(x0: number, x1: number, y: number, step: number, h: number) {
  const out = [];
  for (let x = x0; x + step / 2 <= x1; x += step) {
    out.push(<rect key={`${x0}-${x}`} x={x} y={y - h} width={step / 2} height={h + 1} />);
  }
  return out;
}

function Palm({ x, y, h, s }: { x: number; y: number; h: number; s: number }) {
  const top = y - h;
  const fronds: [number, number][] = [
    [-34, 14],
    [34, 14],
    [-26, -6],
    [26, -6],
    [-12, 22],
    [12, 22],
  ];
  return (
    <g fill="none" stroke="#fff" strokeLinecap="round">
      <path d={`M${x} ${y} q ${-8 * s} ${-h / 2} 0 ${-h}`} strokeWidth={5 * s} />
      {fronds.map(([dx, dy]) => (
        <path
          key={`${dx}-${dy}`}
          d={`M${x} ${top} q ${dx * s * 0.5} ${(dy - 14) * s} ${dx * s} ${dy * s}`}
          strokeWidth={4 * s}
        />
      ))}
    </g>
  );
}

// Round-topped window or doorway, cut out of the buildings.
function Arch({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return <path d={`M${x} ${y} v${-(h - w / 2)} a${w / 2} ${w / 2} 0 0 1 ${w} 0 v${h - w / 2} z`} fill="#000" />;
}

export function HeroSkyline({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 360" className={className} aria-hidden>
      <defs>
        <linearGradient id="sky-fill" gradientUnits="userSpaceOnUse" x1="0" y1="40" x2="0" y2="400">
          <stop offset="0" stopColor="#ffc247" />
          <stop offset="0.5" stopColor="#ff5e3a" />
          <stop offset="1" stopColor="#ff2e88" />
        </linearGradient>

        <mask id="sky-shape">
          <g fill="#fff">
            {/* Rampart and water */}
            <rect x="0" y={BASE - 12} width="400" height={400 - BASE + 12} />
            {merlons(0, 400, BASE - 12, 14, 7)}
            {/* Left house */}
            <rect x="8" y={BASE - 52} width="44" height="60" />
            {/* Koutoubia minaret */}
            <rect x="60" y="118" width="44" height={BASE - 118} />
            {merlons(60, 104, 118, 8, 7)}
            <rect x="73" y="82" width="18" height="40" />
            {merlons(73, 91, 82, 6, 5)}
            <path d="M75 78 Q82 54 89 78 Z" />
            <rect x="81.2" y="34" width="1.6" height="26" />
            <circle cx="82" cy="56" r="3.6" />
            <circle cx="82" cy="47" r="2.8" />
            <circle cx="82" cy="39.5" r="2" />
            {/* Middle houses */}
            <rect x="110" y={BASE - 44} width="42" height="50" />
            <rect x="152" y={BASE - 30} width="46" height="40" />
            <rect x="198" y={BASE - 48} width="48" height="50" />
            <path d={`M160 ${BASE - 30} a15 15 0 0 1 30 0 z`} />
            {/* Domed shrine */}
            <rect x="252" y={BASE - 66} width="62" height="70" />
            <path d={`M254 ${BASE - 66} Q256 ${BASE - 104} 283 ${BASE - 116} Q310 ${BASE - 104} 312 ${BASE - 66} Z`} />
            <rect x="282.2" y={BASE - 134} width="1.6" height="20" />
            <circle cx="283" cy={BASE - 122} r="2.6" />
            {/* Second minaret */}
            <rect x="328" y="166" width="26" height={BASE - 166} />
            {merlons(328, 354, 166, 6, 5)}
            <rect x="336" y="144" width="10" height="24" />
            <path d="M336 144 Q341 128 346 144 Z" />
            <rect x="340.3" y="118" width="1.4" height="14" />
            <circle cx="341" cy="127" r="2.2" />
            {/* Right house */}
            <rect x="358" y={BASE - 40} width="42" height="46" />
          </g>
          <Palm x={30} y={BASE - 52} h={62} s={0.9} />
          <Palm x={384} y={BASE - 40} h={56} s={0.8} />
          <Palm x={226} y={BASE - 48} h={50} s={0.7} />

          {/* Windows and doors */}
          <Arch x={77} y={170} w={10} h={22} />
          <Arch x={77} y={226} w={10} h={22} />
          <Arch x={79} y={108} w={6} h={14} />
          <Arch x={337} y={206} w={8} h={18} />
          <Arch x={337} y={250} w={8} h={18} />
          <Arch x={24} y={BASE - 12} w={12} h={26} />
          <Arch x={272} y={BASE - 12} w={22} h={38} />
          <Arch x={124} y={BASE - 18} w={8} h={14} />
          <Arch x={372} y={BASE - 14} w={10} h={20} />
          <rect x="64" y="134" width="36" height="3" fill="#000" />
          <rect x="64" y="252" width="36" height="3" fill="#000" />

          {/* Water lines */}
          <rect y="306" width="400" height="6" fill="#000" />
          <rect y="322" width="400" height="6" fill="#000" />
          <rect y="337" width="400" height="8" fill="#000" />
          <rect y="353" width="400" height="10" fill="#000" />
        </mask>

        {/* Hides the part of the sun outline that is below the rooftops. */}
        <mask id="sky-sun">
          <rect width="400" height="280" fill="#fff" />
        </mask>
      </defs>

      <circle cx="200" cy="196" r="158" fill="none" stroke="url(#sky-fill)" strokeWidth="5" mask="url(#sky-sun)" />
      <rect width="400" height="400" fill="url(#sky-fill)" mask="url(#sky-shape)" />
    </svg>
  );
}
