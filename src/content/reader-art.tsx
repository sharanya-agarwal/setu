"use client";

/**
 * Illustrations for the levelled readers.
 *
 * Original vector scenes — nothing licensed, nothing fetched, and they stay crisp at
 * any size. Each is drawn in a 200x120 box on its own sky-and-ground panel, so the
 * picture reads the same whether the app is in light or dark mode; the surrounding
 * page changes theme, the picture does not, exactly like a real printed book.
 *
 * Only Levels 1 and 2 are illustrated. That is not laziness — it is how levelled
 * readers actually work. Pictures carry meaning for a child who is still decoding
 * words, and are gradually withdrawn so the text has to do the work. A Level 6
 * reader about flood statistics does not want a cartoon.
 */

export type SceneId =
  | "cloud-shy"
  | "cloud-rain"
  | "field-green"
  | "ant-crumb"
  | "ants-share"
  | "bus"
  | "bus-stop"
  | "seed-under"
  | "sprout-sun"
  | "tree-full"
  | "tree-animals"
  | "night-stars"
  | "night-owl"
  | "shoe-lost"
  | "cat-asleep"
  | "kite-sky"
  | "tap-drip"
  | "puddle-mop"
  | "window-child";

const SKY = "#cfe8fb";
const SKY_NIGHT = "#1e2a55";
const GROUND = "#8fcf7a";
const GROUND_DRY = "#d9c58a";
const EARTH = "#8a6244";

/** Shared frame: a rounded panel with sky above and ground below. */
function Frame({
  children,
  sky = SKY,
  ground = GROUND,
  horizon = 88,
}: {
  children?: React.ReactNode;
  sky?: string;
  ground?: string | null;
  horizon?: number;
}) {
  return (
    <svg viewBox="0 0 200 120" width="100%" height="100%" role="presentation">
      <defs>
        <clipPath id="rdr-clip">
          <rect x="0" y="0" width="200" height="120" rx="10" />
        </clipPath>
      </defs>
      <g clipPath="url(#rdr-clip)">
        <rect x="0" y="0" width="200" height="120" fill={sky} />
        {ground && <rect x="0" y={horizon} width="200" height={120 - horizon} fill={ground} />}
        {children}
      </g>
    </svg>
  );
}

function Sun({ x = 168, y = 26, r = 14 }: { x?: number; y?: number; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="#ffd76a" />
      <circle cx={x} cy={y} r={r + 5} fill="#ffd76a" opacity={0.25} />
    </g>
  );
}

function Cloud({ x, y, s = 1, fill = "#ffffff" }: { x: number; y: number; s?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={0} rx={18} ry={11} fill={fill} />
      <ellipse cx={-13} cy={4} rx={12} ry={8} fill={fill} />
      <ellipse cx={14} cy={4} rx={13} ry={8} fill={fill} />
    </g>
  );
}

function Face({ x, y, s = 1, happy = true, shy = false }: { x: number; y: number; s?: number; happy?: boolean; shy?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx={-5} cy={0} r={1.6} fill="#334155" />
      <circle cx={5} cy={0} r={1.6} fill="#334155" />
      {shy ? (
        <path d="M-4 5 q4 -2 8 0" stroke="#334155" strokeWidth={1.4} fill="none" strokeLinecap="round" />
      ) : happy ? (
        <path d="M-5 4 q5 5 10 0" stroke="#334155" strokeWidth={1.6} fill="none" strokeLinecap="round" />
      ) : (
        <path d="M-5 6 q5 -4 10 0" stroke="#334155" strokeWidth={1.6} fill="none" strokeLinecap="round" />
      )}
      {shy && (
        <>
          <ellipse cx={-10} cy={3} rx={3} ry={2} fill="#fb7185" opacity={0.5} />
          <ellipse cx={10} cy={3} rx={3} ry={2} fill="#fb7185" opacity={0.5} />
        </>
      )}
    </g>
  );
}

function Plant({ x, y, h = 16, dry = false }: { x: number; y: number; h?: number; dry?: boolean }) {
  const c = dry ? "#b8a05e" : "#3f8f4a";
  return (
    <g>
      <path d={`M${x} ${y} q0 ${-h / 2} 0 ${-h}`} stroke={c} strokeWidth={2.2} fill="none" strokeLinecap="round" />
      <ellipse cx={x - 5} cy={y - h * 0.6} rx={5} ry={3} fill={c} transform={`rotate(-25 ${x - 5} ${y - h * 0.6})`} />
      <ellipse cx={x + 5} cy={y - h * 0.8} rx={5} ry={3} fill={c} transform={`rotate(25 ${x + 5} ${y - h * 0.8})`} />
    </g>
  );
}

function Star({ x, y, r = 2.2, o = 1 }: { x: number; y: number; r?: number; o?: number }) {
  return (
    <path
      d={`M${x} ${y - r * 2} l${r * 0.6} ${r * 1.3} ${r * 1.4} ${r * 0.4} -${r * 1.1} ${r} ${r * 0.35} ${r * 1.5} -${r * 1.25} -${r * 0.8} -${r * 1.25} ${r * 0.8} ${r * 0.35} -${r * 1.5} -${r * 1.1} -${r} ${r * 1.4} -${r * 0.4}z`}
      fill="#fde68a"
      opacity={o}
    />
  );
}

/* ------------------------------------------------------------------ scenes */

const SCENES: Record<SceneId, () => React.ReactElement> = {
  "cloud-shy": () => (
    <Frame ground={GROUND_DRY}>
      <Sun />
      <Cloud x={120} y={40} s={1.2} fill="#b9c4d4" />
      <g>
        <Cloud x={62} y={44} s={0.85} />
        <Face x={62} y={42} s={0.85} shy />
      </g>
      <Plant x={40} y={110} h={12} dry />
      <Plant x={150} y={112} h={10} dry />
    </Frame>
  ),

  "cloud-rain": () => (
    <Frame ground={GROUND_DRY}>
      <Cloud x={95} y={34} s={1} />
      <Face x={95} y={32} happy />
      {[70, 84, 98, 112, 126].map((x, i) => (
        <g key={x}>
          <path d={`M${x} ${52 + (i % 2) * 6} q2 6 0 9 q-2 -3 0 -9z`} fill="#5aa9e6" />
          <path d={`M${x + 5} ${66 + (i % 2) * 5} q1.5 5 0 7 q-1.5 -2 0 -7z`} fill="#5aa9e6" opacity={0.75} />
        </g>
      ))}
      <Plant x={44} y={110} h={13} dry />
      <Plant x={158} y={112} h={11} dry />
    </Frame>
  ),

  "field-green": () => (
    <Frame>
      <Sun />
      <Cloud x={48} y={26} s={0.7} />
      {[26, 52, 78, 104, 130, 156, 180].map((x, i) => (
        <Plant key={x} x={x} y={112} h={16 + (i % 3) * 5} />
      ))}
    </Frame>
  ),

  "ant-crumb": () => (
    <Frame ground={EARTH} horizon={92}>
      <Sun x={30} y={24} r={11} />
      <g transform="translate(96 78)">
        <rect x={-14} y={-24} width={26} height={20} rx={4} fill="#e8c07d" transform="rotate(-8)" />
        <g>
          <ellipse cx={0} cy={4} rx={7} ry={5} fill="#7c3d1f" />
          <ellipse cx={-9} cy={2} rx={4.5} ry={4} fill="#7c3d1f" />
          <circle cx={-16} cy={0} r={4} fill="#7c3d1f" />
          <path d="M-18 -3 q-3 -5 -6 -6M-17 -1 q-4 -4 -8 -4" stroke="#7c3d1f" strokeWidth={1.2} fill="none" strokeLinecap="round" />
          {[-6, 0, 6].map((dx) => (
            <path key={dx} d={`M${dx} 8 q1 5 3 7`} stroke="#7c3d1f" strokeWidth={1.4} fill="none" strokeLinecap="round" />
          ))}
        </g>
      </g>
    </Frame>
  ),

  "ants-share": () => (
    <Frame ground={EARTH} horizon={92}>
      <Cloud x={44} y={26} s={0.6} />
      {[52, 86, 120, 154].map((x, i) => (
        <g key={x} transform={`translate(${x} ${86 - (i % 2) * 3})`}>
          <ellipse cx={0} cy={0} rx={6} ry={4} fill="#7c3d1f" />
          <ellipse cx={-8} cy={-1} rx={3.6} ry={3.2} fill="#7c3d1f" />
          <circle cx={-14} cy={-2} r={3.2} fill="#7c3d1f" />
          {[-4, 1, 5].map((dx) => (
            <path key={dx} d={`M${dx} 3.5 q1 4 2.5 5.5`} stroke="#7c3d1f" strokeWidth={1.1} fill="none" strokeLinecap="round" />
          ))}
        </g>
      ))}
      <rect x={94} y={58} width={20} height={15} rx={3} fill="#e8c07d" transform="rotate(-6 104 66)" />
    </Frame>
  ),

  bus: () => (
    <Frame>
      <Sun />
      <Cloud x={44} y={24} s={0.7} />
      <g transform="translate(58 46)">
        <rect x={0} y={0} width={94} height={42} rx={9} fill="#c2372f" />
        <rect x={6} y={7} width={22} height={16} rx={3} fill="#cfe8fb" />
        <rect x={34} y={7} width={22} height={16} rx={3} fill="#cfe8fb" />
        <rect x={62} y={7} width={24} height={16} rx={3} fill="#cfe8fb" />
        <rect x={0} y={30} width={94} height={5} fill="#9c2a24" />
        <circle cx={22} cy={44} r={8} fill="#33323a" />
        <circle cx={22} cy={44} r={3.4} fill="#c9c6cf" />
        <circle cx={74} cy={44} r={8} fill="#33323a" />
        <circle cx={74} cy={44} r={3.4} fill="#c9c6cf" />
        <circle cx={92} cy={16} r={3} fill="#ffd76a" />
      </g>
    </Frame>
  ),

  "bus-stop": () => (
    <Frame>
      <Cloud x={40} y={22} s={0.7} />
      <g transform="translate(20 42)">
        <rect x={0} y={4} width={72} height={38} rx={8} fill="#c2372f" />
        <rect x={5} y={10} width={18} height={14} rx={3} fill="#cfe8fb" />
        <rect x={28} y={10} width={18} height={14} rx={3} fill="#cfe8fb" />
        <rect x={51} y={10} width={17} height={14} rx={3} fill="#cfe8fb" />
        <circle cx={18} cy={45} r={7} fill="#33323a" />
        <circle cx={56} cy={45} r={7} fill="#33323a" />
      </g>
      {/* people waiting */}
      {[118, 138, 158].map((x, i) => (
        <g key={x}>
          <circle cx={x} cy={72 - i * 2} r={5} fill="#f2c49b" />
          <rect x={x - 5} y={77 - i * 2} width={10} height={13} rx={4} fill={["#5b7fd4", "#7c5bd4", "#3f8f4a"][i]} />
        </g>
      ))}
      <rect x={104} y={54} width={3} height={36} fill="#6b7280" />
      <rect x={98} y={50} width={16} height={7} rx={2} fill="#6b7280" />
    </Frame>
  ),

  "seed-under": () => (
    <Frame ground={EARTH} horizon={54}>
      <Sun x={168} y={24} r={12} />
      <ellipse cx={100} cy={82} rx={9} ry={12} fill="#c99a5b" />
      <path d="M100 70 q0 -6 0 -10" stroke="#3f8f4a" strokeWidth={2} fill="none" strokeLinecap="round" />
      {[40, 70, 130, 165].map((x) => (
        <circle key={x} cx={x} cy={70 + ((x % 30) % 17)} r={2.2} fill="#6f4c33" />
      ))}
    </Frame>
  ),

  "sprout-sun": () => (
    <Frame ground={EARTH} horizon={82}>
      <Sun />
      <Cloud x={46} y={26} s={0.65} />
      <path d="M100 100 q0 -20 0 -34" stroke="#3f8f4a" strokeWidth={3} fill="none" strokeLinecap="round" />
      <ellipse cx={88} cy={74} rx={11} ry={6} fill="#4faa5b" transform="rotate(-24 88 74)" />
      <ellipse cx={112} cy={70} rx={11} ry={6} fill="#4faa5b" transform="rotate(24 112 70)" />
      {[24, 44].map((x) => (
        <Plant key={x} x={x} y={104} h={10} />
      ))}
    </Frame>
  ),

  "tree-full": () => (
    <Frame>
      <Sun x={172} y={22} r={12} />
      <Cloud x={42} y={22} s={0.65} />
      <rect x={94} y={62} width={13} height={34} rx={3} fill="#8a6244" />
      <circle cx={100} cy={54} r={30} fill="#3f8f4a" />
      <circle cx={78} cy={62} r={19} fill="#4faa5b" />
      <circle cx={122} cy={62} r={19} fill="#4faa5b" />
      {[[86, 44], [110, 48], [98, 34]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={3} fill="#e8564a" />
      ))}
    </Frame>
  ),

  "tree-animals": () => (
    <Frame>
      <Cloud x={38} y={20} s={0.6} />
      <rect x={94} y={62} width={13} height={34} rx={3} fill="#8a6244" />
      <circle cx={100} cy={52} r={30} fill="#3f8f4a" />
      <circle cx={78} cy={60} r={18} fill="#4faa5b" />
      <circle cx={122} cy={60} r={18} fill="#4faa5b" />
      {/* nest + bird */}
      <ellipse cx={76} cy={50} rx={8} ry={4.5} fill="#a9793f" />
      <circle cx={76} cy={44} r={4.5} fill="#e8a33d" />
      <path d="M80 44 l4 1.5 -4 1.5z" fill="#c2782a" />
      <circle cx={77.5} cy={43} r={0.9} fill="#333" />
      {/* squirrel in the trunk hole */}
      <ellipse cx={100} cy={74} rx={5} ry={6} fill="#5c3a22" />
      <circle cx={100} cy={72} r={3.4} fill="#c2782a" />
      <circle cx={101} cy={71} r={0.8} fill="#333" />
      {/* worms below */}
      <path d="M56 106 q6 -5 12 0 q6 5 12 0" stroke="#e0908f" strokeWidth={2.4} fill="none" strokeLinecap="round" />
      <path d="M128 110 q6 -5 12 0" stroke="#e0908f" strokeWidth={2.4} fill="none" strokeLinecap="round" />
    </Frame>
  ),

  "night-stars": () => (
    <Frame sky={SKY_NIGHT} ground="#2a3560" horizon={100}>
      <circle cx={166} cy={28} r={12} fill="#fdf3c7" />
      <circle cx={161} cy={25} r={11} fill={SKY_NIGHT} />
      {[
        [24, 30, 2.4], [52, 20, 1.8], [78, 38, 2.2], [104, 24, 2.8], [126, 44, 1.7],
        [40, 58, 2], [66, 68, 1.6], [92, 56, 2.1], [140, 66, 2.3], [18, 76, 1.7],
      ].map(([x, y, r], i) => (
        <Star key={i} x={x} y={y} r={r} o={0.7 + (i % 3) * 0.15} />
      ))}
      {[10, 40, 70, 100, 130, 160, 190].map((x) => (
        <rect key={x} x={x} y={100} width={18} height={20} fill="#222c52" />
      ))}
    </Frame>
  ),

  "night-owl": () => (
    <Frame sky={SKY_NIGHT} ground="#243055" horizon={104}>
      <circle cx={30} cy={26} r={11} fill="#fdf3c7" />
      {[[70, 22, 2], [110, 34, 2.3], [150, 20, 1.8], [176, 48, 2]].map(([x, y, r], i) => (
        <Star key={i} x={x} y={y} r={r} />
      ))}
      <rect x={0} y={72} width={200} height={5} rx={2} fill="#5c3a22" />
      <g transform="translate(100 56)">
        <ellipse cx={0} cy={2} rx={16} ry={17} fill="#8a6a4a" />
        <path d="M-14 -10 l4 -9 6 6z" fill="#8a6a4a" />
        <path d="M14 -10 l-4 -9 -6 6z" fill="#8a6a4a" />
        <circle cx={-6} cy={-2} r={5.5} fill="#fdf3c7" />
        <circle cx={6} cy={-2} r={5.5} fill="#fdf3c7" />
        <circle cx={-6} cy={-2} r={2.6} fill="#2b2118" />
        <circle cx={6} cy={-2} r={2.6} fill="#2b2118" />
        <path d="M0 3 l-3 4 6 0z" fill="#e8a33d" />
      </g>
    </Frame>
  ),

  "shoe-lost": () => (
    <Frame ground="#e4d9c4" horizon={92}>
      <rect x={0} y={0} width={200} height={92} fill="#f3ece0" />
      <g transform="translate(52 66)">
        <path d="M0 14 q2 -14 12 -14 q8 0 12 6 l16 4 q10 2 10 8 l0 2 -50 0 z" fill="#c2372f" />
        <path d="M6 6 l8 2M9 2 l8 3" stroke="#f7eae8" strokeWidth={1.6} strokeLinecap="round" />
      </g>
      <g opacity={0.35}>
        <path d="M132 74 q2 -12 10 -12 q7 0 10 5 l14 3 q9 2 9 7 l0 2 -43 0z" fill="#8a8a8a" />
      </g>
      <text x={148} y={44} fontSize={20} fill="#94a3b8" fontWeight={700}>
        ?
      </text>
    </Frame>
  ),

  "cat-asleep": () => (
    <Frame ground="#e4d9c4" horizon={94}>
      <rect x={0} y={0} width={200} height={94} fill="#f3ece0" />
      <g transform="translate(100 74)">
        <path d="M-34 14 q2 -16 14 -16 q9 0 13 7 l18 4 q11 2 11 9 l0 -4 -56 0 z" fill="#c2372f" />
        <ellipse cx={-2} cy={-2} rx={26} ry={14} fill="#8a8a94" />
        <circle cx={-24} cy={-6} r={9} fill="#8a8a94" />
        <path d="M-30 -12 l2 -6 5 4z" fill="#8a8a94" />
        <path d="M-19 -13 l0 -6 5 5z" fill="#8a8a94" />
        <path d="M-29 -5 q3 2 6 0" stroke="#4b5563" strokeWidth={1.2} fill="none" strokeLinecap="round" />
        <path d="M-21 -5 q3 2 6 0" stroke="#4b5563" strokeWidth={1.2} fill="none" strokeLinecap="round" />
        <path d="M22 -4 q12 -2 10 -12" stroke="#8a8a94" strokeWidth={5} fill="none" strokeLinecap="round" />
      </g>
      <g fill="#9aa3b2">
        <text x={148} y={36} fontSize={13} fontWeight={700}>z</text>
        <text x={158} y={26} fontSize={16} fontWeight={700}>Z</text>
      </g>
    </Frame>
  ),

  "kite-sky": () => (
    <Frame>
      <Sun />
      <Cloud x={50} y={24} s={0.7} />
      <g transform="translate(112 34) rotate(14)">
        <path d="M0 -20 L16 0 L0 22 L-16 0 Z" fill="#e0518c" />
        <path d="M0 -20 L0 22M-16 0 L16 0" stroke="#f7d3e2" strokeWidth={1.4} />
        <path d="M0 22 q6 8 -2 14 q8 4 2 12" stroke="#e0518c" strokeWidth={1.6} fill="none" />
      </g>
      <path d="M96 44 q-30 26 -46 46" stroke="#94a3b8" strokeWidth={1.2} fill="none" />
      <g transform="translate(48 96)">
        <circle cx={0} cy={-16} r={6} fill="#f2c49b" />
        <rect x={-6} y={-10} width={12} height={16} rx={5} fill="#5b7fd4" />
        <path d="M4 -8 q6 -3 8 -6" stroke="#f2c49b" strokeWidth={3} fill="none" strokeLinecap="round" />
      </g>
    </Frame>
  ),

  "tap-drip": () => (
    <Frame sky="#eef4f8" ground="#d7e3ea" horizon={96}>
      <rect x={110} y={30} width={12} height={30} rx={3} fill="#b6c2cc" />
      <rect x={78} y={54} width={46} height={10} rx={5} fill="#b6c2cc" />
      <rect x={74} y={60} width={10} height={8} rx={2} fill="#9fadb8" />
      <circle cx={116} cy={28} r={8} fill="#8fa0ad" />
      {[76, 88, 100].map((y, i) => (
        <path key={y} d={`M79 ${y} q2 5 0 7 q-2 -2 0 -7z`} fill="#5aa9e6" opacity={1 - i * 0.22} />
      ))}
      <ellipse cx={80} cy={104} rx={22} ry={5} fill="#7fc4e8" />
    </Frame>
  ),

  "puddle-mop": () => (
    <Frame sky="#eef4f8" ground="#7fc4e8" horizon={86}>
      <rect x={0} y={0} width={200} height={86} fill="#eef4f8" />
      <ellipse cx={100} cy={100} rx={92} ry={18} fill="#7fc4e8" />
      <ellipse cx={70} cy={98} rx={28} ry={7} fill="#a8d9f0" />
      <g transform="translate(140 60)">
        <circle cx={0} cy={-18} r={7} fill="#f2c49b" />
        <rect x={-7} y={-11} width={14} height={20} rx={5} fill="#3f8f4a" />
        <path d="M6 -8 l16 -18" stroke="#a9793f" strokeWidth={3} strokeLinecap="round" />
        <path d="M20 -30 q8 4 6 12 q-8 2 -12 -4z" fill="#d8d2c4" />
      </g>
      <path d="M18 74 q10 -4 20 0" stroke="#b6c2cc" strokeWidth={2} fill="none" strokeLinecap="round" />
    </Frame>
  ),

  "window-child": () => (
    <Frame sky="#2a2140" ground="#3a2f52" horizon={106}>
      <rect x={30} y={14} width={140} height={82} rx={6} fill={SKY_NIGHT} />
      <rect x={30} y={14} width={140} height={82} rx={6} fill="none" stroke="#6b5f8a" strokeWidth={4} />
      <line x1={100} y1={14} x2={100} y2={96} stroke="#6b5f8a" strokeWidth={4} />
      <line x1={30} y1={55} x2={170} y2={55} stroke="#6b5f8a" strokeWidth={4} />
      {[[52, 32, 2.2], [76, 42, 1.7], [124, 30, 2.5], [150, 44, 1.9], [60, 76, 2], [136, 78, 2.2]].map(([x, y, r], i) => (
        <Star key={i} x={x} y={y} r={r} />
      ))}
      <g transform="translate(100 100)">
        <circle cx={0} cy={-14} r={11} fill="#f2c49b" />
        <path d="M-11 -18 q11 -10 22 0 q-4 -12 -22 -4z" fill="#3b2a20" />
        <circle cx={-4} cy={-14} r={1.3} fill="#333" />
        <circle cx={4} cy={-14} r={1.3} fill="#333" />
        <path d="M-3 -9 q3 3 6 0" stroke="#333" strokeWidth={1.2} fill="none" strokeLinecap="round" />
      </g>
    </Frame>
  ),
};

/** Renders one scene. Unknown ids render nothing rather than throwing. */
export function ReaderScene({ id }: { id: SceneId }) {
  const Scene = SCENES[id];
  return Scene ? <Scene /> : null;
}

export const SCENE_IDS = Object.keys(SCENES) as SceneId[];
