"use client";

import { DiagramFrame, useDiagramPlayer } from "./diagram-frame";

/**
 * ClatterDB — the LSM write path.
 *
 * Traces a write from the WAL through the memtable, out to an L0 SSTable on
 * flush, and finally through compaction into L1. This is the reason the engine
 * uses an LSM-tree at all: every disk write is sequential.
 */

type Frame = {
  wal: number;
  memtable: string[];
  l0: string[][];
  l1: string[];
  highlight: "wal" | "memtable" | "l0" | "l1" | null;
  note: string;
};

const FRAMES: Frame[] = [
  { wal: 0, memtable: [], l0: [], l1: [], highlight: null,
    note: "idle · memtable empty" },
  { wal: 1, memtable: [], l0: [], l1: [], highlight: "wal",
    note: "put(k=42) → appended to write-ahead log first · durable" },
  { wal: 1, memtable: ["42"], l0: [], l1: [], highlight: "memtable",
    note: "insert into in-memory sorted table · ack the client" },
  { wal: 3, memtable: ["17", "42", "88"], l0: [], l1: [], highlight: "memtable",
    note: "further writes accumulate · kept sorted in memory" },
  { wal: 4, memtable: ["09", "17", "42", "88"], l0: [], l1: [], highlight: "memtable",
    note: "memtable at threshold · flush triggered" },
  { wal: 0, memtable: [], l0: [["09", "17", "42", "88"]], l1: [], highlight: "l0",
    note: "flushed to L0 as an immutable SSTable · one sequential write" },
  { wal: 2, memtable: ["23", "55"], l0: [["09", "17", "42", "88"]], l1: [], highlight: "memtable",
    note: "new writes land in a fresh memtable · L0 is never mutated" },
  { wal: 0, memtable: [], l0: [["09", "17", "42", "88"], ["23", "55"]], l1: [], highlight: "l0",
    note: "second flush · L0 now holds overlapping key ranges" },
  { wal: 0, memtable: [], l0: [], l1: ["09", "17", "23", "42", "55", "88"], highlight: "l1",
    note: "compaction merges L0 into L1 · reads get one sorted run" },
];

export function LsmTree() {
  const { step, playing, speed, setSpeed, setStep, togglePlay, reset } =
    useDiagramPlayer(
    FRAMES.length,
    1400
  );
  const f = FRAMES[step];

  return (
    <DiagramFrame
      label="lsm write path"
      status={f.note}
      steps={FRAMES.length}
      step={step}
      onStep={setStep}
      onReset={reset}
      playing={playing}
      onTogglePlay={togglePlay}
      speed={speed}
      onSpeedChange={setSpeed}
      legend={[
        { color: "var(--dg-flight)", label: "in memory" },
        { color: "var(--dg-commit)", label: "on disk, immutable" },
        { color: "var(--dg-idle)", label: "empty" },
      ]}
      caption="Time-series writes are almost all appends, which is what makes an LSM-tree the right shape: nothing is ever updated in place, so every disk write is sequential and compaction cleans up later, off the write path."
    >
      <div className="flex min-w-[520px] flex-col gap-3">
        <Stage
          name="Write-ahead log"
          hint="durability"
          active={f.highlight === "wal"}
        >
          <div className="flex gap-1">
            {Array.from({ length: 6 }, (_, i) => (
              <Cell key={i} on={i < f.wal} tone="flight" />
            ))}
          </div>
        </Stage>

        <Arrow />

        <Stage
          name="Memtable"
          hint="sorted, in memory"
          active={f.highlight === "memtable"}
        >
          <div className="flex gap-1">
            {f.memtable.length === 0 ? (
              <Empty label="empty" />
            ) : (
              f.memtable.map((k) => <Key key={k} value={k} tone="flight" />)
            )}
          </div>
        </Stage>

        <Arrow label="flush at threshold" />

        <Stage name="L0 SSTables" hint="immutable" active={f.highlight === "l0"}>
          <div className="flex flex-wrap gap-2">
            {f.l0.length === 0 ? (
              <Empty label="none" />
            ) : (
              f.l0.map((table, i) => (
                <div
                  key={i}
                  className="flex gap-1 border border-line/12 p-1.5"
                >
                  {table.map((k) => (
                    <Key key={k} value={k} tone="commit" />
                  ))}
                </div>
              ))
            )}
          </div>
        </Stage>

        <Arrow label="compaction" />

        <Stage name="L1" hint="one sorted run" active={f.highlight === "l1"}>
          <div className="flex gap-1">
            {f.l1.length === 0 ? (
              <Empty label="none" />
            ) : (
              f.l1.map((k) => <Key key={k} value={k} tone="commit" />)
            )}
          </div>
        </Stage>
      </div>
    </DiagramFrame>
  );
}

function Stage({
  name,
  hint,
  active,
  children,
}: {
  name: string;
  hint: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      className="grid grid-cols-[150px_1fr] items-center gap-4 border p-3 transition-colors duration-300"
      style={{
        borderColor: active ? "var(--dg-active)" : "var(--dg-idle)",
        background: active ? "rgb(var(--c-line) / 0.03)" : "transparent",
      }}
    >
      <div>
        <p
          className="font-mono text-nano uppercase tracking-code transition-colors duration-300"
          style={{ color: active ? "var(--dg-active)" : "rgb(var(--c-dim))" }}
        >
          {name}
        </p>
        <p className="mt-1 font-mono text-nano text-dim/70">{hint}</p>
      </div>
      {children}
    </div>
  );
}

function Arrow({ label }: { label?: string }) {
  return (
    <div className="flex items-center gap-2 pl-[74px]" aria-hidden>
      <span className="h-4 w-px bg-line/20" />
      {label && <span className="eyebrow">{label}</span>}
    </div>
  );
}

function Cell({ on, tone }: { on: boolean; tone: "flight" | "commit" }) {
  return (
    <span
      className="h-5 w-5 border transition-all duration-300"
      style={{
        borderColor: on ? `var(--dg-${tone})` : "var(--dg-idle)",
        background: on ? `var(--dg-${tone})` : "transparent",
        opacity: on ? 0.45 : 1,
      }}
    />
  );
}

function Key({ value, tone }: { value: string; tone: "flight" | "commit" }) {
  return (
    <span
      className="flex h-6 min-w-[26px] items-center justify-center px-1.5 font-mono text-nano transition-all duration-300"
      style={{
        border: `1px solid var(--dg-${tone})`,
        color: `var(--dg-${tone})`,
        background: `color-mix(in srgb, var(--dg-${tone}) 14%, transparent)`,
      }}
    >
      {value}
    </span>
  );
}

function Empty({ label }: { label: string }) {
  return <span className="font-mono text-nano text-dim/50">{label}</span>;
}
