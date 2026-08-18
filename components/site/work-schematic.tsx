/**
 * Card thumbnails for Selected work.
 *
 * The reference site uses abstract line schematics rather than screenshots,
 * which suits systems projects — none of these has an interface to photograph.
 * Each is a reduction of that project's interactive diagram, so the card and
 * the page it opens are visibly the same idea.
 */

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1,
} as const;

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <div className="border border-line/12 bg-line/[0.015] p-4">
      <svg
        viewBox="0 0 160 96"
        className="h-auto w-full text-dim"
        role="img"
        aria-hidden
      >
        {children}
      </svg>
    </div>
  );
}

/** CloudPlay — capacity packed into hosts. */
export function BinPackSchematic() {
  return (
    <Frame>
      {[0, 1, 2, 3].map((h) => (
        <g key={h}>
          <rect x={26 + h * 30} y={20} width={20} height={56} {...stroke} />
          {[0, 1, 2].map((u) => (
            <rect
              key={u}
              x={26 + h * 30}
              y={76 - (u + 1) * 14}
              width={20}
              height={14}
              fill="currentColor"
              opacity={u < 3 - h ? 0.28 : 0}
            />
          ))}
        </g>
      ))}
    </Frame>
  );
}

/** BlitzQueue — a bounded ring with head and tail. */
export function RingSchematic() {
  const slots = 12;
  return (
    <Frame>
      <circle cx={80} cy={48} r={30} {...stroke} strokeDasharray="2 3" />
      {Array.from({ length: slots }, (_, i) => {
        const a = (i / slots) * Math.PI * 2 - Math.PI / 2;
        const x = 80 + Math.cos(a) * 30;
        const y = 48 + Math.sin(a) * 30;
        return (
          <rect
            key={i}
            {...stroke}
            x={x - 3.5}
            y={y - 3.5}
            width={7}
            height={7}
            fill={i < 5 ? "currentColor" : "none"}
            fillOpacity={0.35}
          />
        );
      })}
    </Frame>
  );
}

/** Pythia — a routed graph with a loop back. */
export function GraphSchematic() {
  return (
    <Frame>
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x={12 + i * 36} y={36} width={26} height={18} {...stroke} />
          {i < 3 && (
            <line x1={38 + i * 36} y1={45} x2={48 + i * 36} y2={45} {...stroke} />
          )}
        </g>
      ))}
      <path
        d="M 97 54 C 97 74, 61 74, 61 54"
        {...stroke}
        strokeDasharray="2 2"
      />
    </Frame>
  );
}

/** ClatterDB — data settling through levels. */
export function LayerSchematic() {
  return (
    <Frame>
      {[
        { y: 18, w: 40 },
        { y: 40, w: 70 },
        { y: 62, w: 110 },
      ].map((l, i) => (
        <g key={i}>
          <rect x={25} y={l.y} width={l.w} height={14} {...stroke} />
          {i < 2 && (
            <line x1={45} y1={l.y + 14} x2={45} y2={l.y + 22} {...stroke} strokeDasharray="2 2" />
          )}
        </g>
      ))}
    </Frame>
  );
}

export const SCHEMATICS: Record<string, () => JSX.Element> = {
  cloudplay: BinPackSchematic,
  blitzqueue: RingSchematic,
  pythia: GraphSchematic,
  clatterdb: LayerSchematic,
};
