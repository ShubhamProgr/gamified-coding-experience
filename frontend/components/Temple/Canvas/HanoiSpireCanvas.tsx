"use client";

export type TempleEvent = {
  action?: string;
  disk_size?: number;
  from_peg?: string;
  to_peg?: string;
  move_number?: number;
  pegs?: Record<string, number[]>;
};

type Props = {
  timeline: Array<Record<string, unknown>>;
  index: number;
  disks: number;
  pegs: 3 | 4;
  sceneImage?: string;
};

const VIEW_WIDTH = 760;
const VIEW_HEIGHT = 400;

type Layout = {
  baseY: number;
  poleTop: number;
  diskHeight: number;
  diskStep: number;
  left: number;
  right: number;
  basePad: number;
  baseHeight: number;
};

const DRAWN_LAYOUT: Layout = {
  baseY: 318,
  poleTop: 74,
  diskHeight: 22,
  diskStep: 25,
  left: 160,
  right: 600,
  basePad: 102,
  baseHeight: 20,
};

const SCENE_LAYOUT: Layout = {
  baseY: 236,
  poleTop: 112,
  diskHeight: 17,
  diskStep: 19,
  left: 208,
  right: 566,
  basePad: 34,
  baseHeight: 16,
};

const DISK_COLORS = ["#2f6ca3", "#2f8f83", "#c0602c", "#d4a13c", "#8a5a9e", "#b23a48"];

function pegPositions(count: number, layout: Layout) {
  if (count <= 1) return [(layout.left + layout.right) / 2];
  return Array.from(
    { length: count },
    (_, i) => layout.left + (i * (layout.right - layout.left)) / (count - 1)
  );
}

function diskWidth(size: number, pegCount: number, layout: Layout, compact: boolean) {
  const spacing =
    pegCount > 1
      ? (layout.right - layout.left) / (pegCount - 1)
      : layout.right - layout.left;
  const natural = compact ? 38 + size * 15 : 44 + size * 18;
  return Math.min(spacing * 0.82, natural);
}

function buildState(events: TempleEvent[], upTo: number, disks: number, pegCount: number) {
  let initial: Record<string, number[]> | null = null;
  for (const event of events) {
    if (event.action === "INITIAL_STATE" && event.pegs) {
      initial = event.pegs;
      break;
    }
  }
  if (!initial) {
    initial = {};
    for (const pegId of ["A", "B", "C", "D"].slice(0, pegCount)) {
      initial[pegId] = [];
    }
    initial.A = Array.from({ length: disks }, (_, i) => disks - i);
  }
  const state: Record<string, number[]> = {};
  for (const [pegId, sizes] of Object.entries(initial)) {
    state[pegId] = [...sizes];
  }
  const limit = Math.min(upTo, events.length - 1);
  for (let i = 0; i <= limit; i += 1) {
    const event = events[i];
    if (event.action !== "MOVE_DISK") continue;
    if (typeof event.disk_size !== "number") continue;
    const fromPeg = event.from_peg;
    const toPeg = event.to_peg;
    if (typeof fromPeg !== "string" || typeof toPeg !== "string") continue;
    const source = state[fromPeg];
    const target = state[toPeg];
    if (!source || !target) continue;
    const at = source.lastIndexOf(event.disk_size);
    if (at === -1) continue;
    source.splice(at, 1);
    target.push(event.disk_size);
  }
  return state;
}

export default function HanoiSpireCanvas({ timeline, index, disks, pegs, sceneImage }: Props) {
  const events = timeline as TempleEvent[];
  const isScene = Boolean(sceneImage);
  const layout = isScene ? SCENE_LAYOUT : DRAWN_LAYOUT;
  const positions = pegPositions(pegs, layout);
  const pegX: Record<string, number> = { A: positions[0], B: positions[1], C: positions[2] };
  if (pegs === 4) pegX.D = positions[3];

  const state = buildState(events, index, disks, pegs);
  const pegOrder = ["A", "B", "C", "D"].slice(0, pegs);

  let lastMove: TempleEvent | null = null;
  let moveCount = 0;
  const limit = Math.min(index, events.length - 1);
  for (let i = 0; i <= limit; i += 1) {
    if (events[i]?.action === "MOVE_DISK") {
      lastMove = events[i];
      moveCount += 1;
    }
  }
  const optimal = 2 ** disks - 1;
  const totalMoves = events.filter((event) => event.action === "MOVE_DISK").length;

  const baseLeft = layout.left - layout.basePad;
  const baseWidth = (layout.right - layout.left) + layout.basePad * 2;
  const baseCenter = baseLeft + baseWidth / 2;

  return (
    <section className={`temple-stage${isScene ? " is-scene" : ""}`}>
      <div className="temple-stage-head">
        <div className="temple-stage-title">
          <span>Spire board</span>
          <small>Move every disc from A to C</small>
        </div>
        <div className="temple-stage-stats">
          <span>
            moves <b>{moveCount}</b>
          </span>
          <span>
            optimal <b>{optimal}</b>
          </span>
          {totalMoves > 0 && <span className="is-live">live</span>}
        </div>
      </div>
      <svg
        className="temple-stage-svg"
        viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
        preserveAspectRatio={isScene ? "xMidYMid slice" : "xMidYMid meet"}
        role="img"
        aria-label={`Hanoi board with ${disks} disks on ${pegs} pegs before a pyramid temple`}
      >
        <defs>
          <linearGradient id="temple-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fbe9c4" />
            <stop offset="46%" stopColor="#f3cf94" />
            <stop offset="76%" stopColor="#e8b26a" />
            <stop offset="100%" stopColor="#d99a54" />
          </linearGradient>
          <radialGradient id="temple-sun-glow">
            <stop offset="0%" stopColor="#fff6d8" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#ffe3a0" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#ffe3a0" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="temple-sand" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f0d79f" />
            <stop offset="100%" stopColor="#d9b06a" />
          </linearGradient>
          <linearGradient id="temple-dune" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f3e0b4" />
            <stop offset="100%" stopColor="#e2bf82" />
          </linearGradient>
          <linearGradient id="temple-pyramid" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#e8c184" />
            <stop offset="55%" stopColor="#cf9a55" />
            <stop offset="100%" stopColor="#a5692f" />
          </linearGradient>
          <linearGradient id="temple-facade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e0b675" />
            <stop offset="100%" stopColor="#a5692f" />
          </linearGradient>
          <linearGradient id="temple-base" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6b4a2a" />
            <stop offset="100%" stopColor="#3a2414" />
          </linearGradient>
          <linearGradient id="temple-pole" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#a9741f" />
            <stop offset="45%" stopColor="#ffe6a6" />
            <stop offset="100%" stopColor="#c8922f" />
          </linearGradient>
          <radialGradient id="temple-scene-vignette" cx="50%" cy="46%" r="72%">
            <stop offset="55%" stopColor="#1a0f06" stopOpacity="0" />
            <stop offset="100%" stopColor="#1a0f06" stopOpacity="0.42" />
          </radialGradient>
          <filter id="temple-disk-shadow" x="-20%" y="-40%" width="140%" height="180%">
            <feDropShadow dx="0" dy="2.5" stdDeviation="2.2" floodColor="#3a2414" floodOpacity="0.28" />
          </filter>
        </defs>

        {isScene ? (
          <>
            <image
              href={sceneImage}
              x="0"
              y="0"
              width={VIEW_WIDTH}
              height={VIEW_HEIGHT}
              preserveAspectRatio="xMidYMid slice"
            />
            <rect
              x="0"
              y="0"
              width={VIEW_WIDTH}
              height={VIEW_HEIGHT}
              fill="url(#temple-scene-vignette)"
            />
            <ellipse
              cx={baseCenter}
              cy={layout.baseY + layout.baseHeight + 6}
              rx={baseWidth / 2 + 16}
              ry="10"
              fill="#1a0f06"
              opacity="0.35"
            />
          </>
        ) : (
          <g>
            <rect x="0" y="0" width={VIEW_WIDTH} height={VIEW_HEIGHT} fill="url(#temple-sky)" />
            <circle cx="612" cy="96" r="104" fill="url(#temple-sun-glow)" />
            <circle cx="612" cy="96" r="34" fill="#fff1c8" />
            <circle cx="612" cy="96" r="34" fill="none" stroke="#ffe3a0" strokeWidth="2" opacity="0.6" />

            <g opacity="0.92">
              <polygon points="128,262 214,142 300,262" fill="url(#temple-pyramid)" />
              <polygon points="214,142 300,262 214,262" fill="#8a4f22" opacity="0.26" />
              <polygon points="300,262 358,180 416,262" fill="url(#temple-pyramid)" />
              <polygon points="358,180 416,262 358,262" fill="#8a4f22" opacity="0.22" />
              <polygon points="432,262 472,204 512,262" fill="url(#temple-pyramid)" />
              <polygon points="472,204 512,262 472,262" fill="#8a4f22" opacity="0.2" />
            </g>

            <g opacity="0.95">
              <ellipse cx="380" cy="232" rx="48" ry="54" fill="#ffd27a" opacity="0.3" />
              <polygon points="244,264 250,196 256,264" fill="url(#temple-facade)" />
              <polygon points="504,264 510,196 516,264" fill="url(#temple-facade)" />
              <circle cx="250" cy="194" r="3" fill="#e3b96a" />
              <circle cx="510" cy="194" r="3" fill="#e3b96a" />
              <rect x="282" y="246" width="196" height="18" rx="3" fill="url(#temple-facade)" />
              <rect x="298" y="228" width="164" height="20" rx="3" fill="url(#temple-facade)" />
              <rect x="316" y="208" width="128" height="22" rx="3" fill="url(#temple-facade)" />
              <rect x="334" y="186" width="92" height="24" rx="3" fill="url(#temple-facade)" />
              <rect x="352" y="166" width="56" height="22" rx="3" fill="url(#temple-facade)" />
              <polygon points="380,132 410,166 350,166" fill="url(#temple-pyramid)" />
              <rect x="366" y="228" width="28" height="36" rx="12" fill="#3a2414" />
              <rect x="372" y="236" width="16" height="28" rx="8" fill="#ffd27a" opacity="0.55" />
              <circle cx="380" cy="130" r="4" fill="#e3b96a" />
            </g>

            <path
              d="M0 286 C 120 262 210 300 330 288 C 460 275 560 306 760 280 L760 400 L0 400 Z"
              fill="url(#temple-sand)"
            />
            <path
              d="M0 318 C 150 296 260 336 400 316 C 540 298 650 330 760 312 L760 400 L0 400 Z"
              fill="url(#temple-dune)"
            />
          </g>
        )}

        <rect
          x={baseLeft}
          y={layout.baseY}
          width={baseWidth}
          height={layout.baseHeight}
          rx={layout.baseHeight / 2}
          fill="url(#temple-base)"
        />
        <rect x={baseLeft} y={layout.baseY} width={baseWidth} height="4" rx="2" fill="#f6d98a" opacity="0.6" />
        {!isScene && (
          <rect
            x={baseLeft}
            y={layout.baseY + 16}
            width={baseWidth}
            height="4"
            rx="2"
            fill="#000000"
            opacity="0.18"
          />
        )}

        {pegOrder.map((pegId, pegIndex) => {
          const x = pegX[pegId];
          const role = pegIndex === 0 ? "source" : pegIndex === pegOrder.length - 1 ? "target" : "aux";
          return (
            <g key={pegId}>
              <rect
                x={x - 4}
                y={layout.poleTop}
                width="8"
                height={layout.baseY - layout.poleTop}
                rx="4"
                fill="url(#temple-pole)"
              />
              <circle cx={x} cy={layout.poleTop} r="10" fill="#ffd27a" opacity="0.28" />
              <circle cx={x} cy={layout.poleTop} r="7" fill="#c8922f" />
              <circle cx={x} cy={layout.poleTop} r="3" fill="#fff1c8" opacity="0.75" />
              <text
                x={x}
                y={layout.baseY + (isScene ? 26 : 46)}
                textAnchor="middle"
                className="temple-peg-label"
                style={isScene ? { fill: "#f6e8cf" } : undefined}
              >
                {pegId}
              </text>
              <text
                x={x}
                y={layout.baseY + (isScene ? 40 : 62)}
                textAnchor="middle"
                className="temple-peg-role"
                style={isScene ? { fill: "#d3bd93" } : undefined}
              >
                {role}
              </text>
            </g>
          );
        })}

        {pegOrder.flatMap((pegId) =>
          (state[pegId] || []).map((size, stackIndex) => {
            const width = diskWidth(size, pegs, layout, isScene);
            const x = pegX[pegId] - width / 2;
            const y = layout.baseY - stackIndex * layout.diskStep - layout.diskHeight;
            return (
              <g
                key={`disk-${size}`}
                className="temple-disk"
                style={{ transform: `translate(${x}px, ${y}px)` }}
              >
                <rect
                  width={width}
                  height={layout.diskHeight}
                  rx="8"
                  fill={DISK_COLORS[(size - 1) % DISK_COLORS.length]}
                  filter="url(#temple-disk-shadow)"
                />
                <rect width={width} height="6" rx="3" fill="#ffffff" opacity="0.32" />
                <circle
                  cx={width / 2}
                  cy={layout.diskHeight / 2}
                  r={isScene ? 7 : 8}
                  fill="#fdf6e6"
                  opacity="0.8"
                />
                <text
                  x={width / 2}
                  y={layout.diskHeight / 2 + 4}
                  textAnchor="middle"
                  className="temple-disk-label"
                >
                  {size}
                </text>
              </g>
            );
          })
        )}

        {lastMove && (
          <g className="temple-move-chip">
            <rect x="44" y="36" width="170" height="30" rx="15" fill="#fffaf0" opacity="0.92" />
            <text x="60" y="56" className="temple-move-caption">
              disk {lastMove.disk_size}: {lastMove.from_peg} {"\u2192"} {lastMove.to_peg}
            </text>
          </g>
        )}
      </svg>
    </section>
  );
}
