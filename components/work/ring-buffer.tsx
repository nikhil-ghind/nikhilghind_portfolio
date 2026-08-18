"use client";

import { DiagramFrame, useDiagramPlayer } from "./diagram-frame";

const SLOTS = 12;

/**
 * BlitzQueue — bounded lock-free MPMC ring buffer.
 *
 * Shows the mechanic the write-up describes: a producer claims slot `head`,
 * stamps its sequence counter, and only then can a consumer at `tail` take it.
 * The sequence number, not a lock, is what makes the handoff safe.
 */

type Frame = {
  head: number;
  tail: number;
  /** slot index -> sequence value, present only once written */
  filled: Record<number, number>;
  note: string;
};

// One lap plus contention, hand-authored so each step teaches one thing.
const FRAMES: Frame[] = buildFrames();

function buildFrames(): Frame[] {
  const f: Frame[] = [];
  const filled: Record<number, number> = {};
  let head = 0;
  let tail = 0;

  const push = (note: string) =>
    f.push({ head, tail, filled: { ...filled }, note });

  push("empty ring · head == tail · nothing to consume");

  for (let i = 0; i < 4; i++) {
    filled[head] = head + 1;
    head = (head + 1) % SLOTS;
    push(
      `producer claims slot ${(head - 1 + SLOTS) % SLOTS} · seq=${
        (head - 1 + SLOTS) % SLOTS + 1
      } published`
    );
  }

  for (let i = 0; i < 2; i++) {
    delete filled[tail];
    tail = (tail + 1) % SLOTS;
    push(`consumer takes slot ${(tail - 1 + SLOTS) % SLOTS} · seq matched`);
  }

  for (let i = 0; i < 3; i++) {
    filled[head] = head + 1;
    head = (head + 1) % SLOTS;
    push(`two producers race · CAS decides · one retries, neither blocks`);
  }

  push("steady state · producers and consumers never share a lock");
  return f;
}

export function RingBuffer() {
  const { step, playing, speed, setSpeed, setStep, togglePlay, reset } =
    useDiagramPlayer(
    FRAMES.length,
    950
  );
  const frame = FRAMES[step];

  const size = 260;
  const c = size / 2;
  const r = 96;

  return (
    <DiagramFrame
      label="ring buffer · mpmc"
      status={frame.note}
      steps={FRAMES.length}
      step={step}
      onStep={setStep}
      onReset={reset}
      playing={playing}
      onTogglePlay={togglePlay}
      speed={speed}
      onSpeedChange={setSpeed}
      legend={[
        { color: "var(--dg-idle)", label: "empty slot" },
        { color: "var(--dg-commit)", label: "published" },
        { color: "var(--dg-active)", label: "head (producer)" },
        { color: "var(--dg-flight)", label: "tail (consumer)" },
      ]}
      caption="A bounded ring of 12 slots. Producers advance head, consumers advance tail, and each slot carries a sequence counter that says whose turn it is. No mutex is involved at any point — the counters are the handoff."
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="mx-auto"
        role="img"
        aria-label={`Ring buffer state: ${frame.note}`}
      >
        <circle
          cx={c}
          cy={c}
          r={r}
          fill="none"
          stroke="var(--dg-idle)"
          strokeWidth="1"
        />

        {Array.from({ length: SLOTS }, (_, i) => {
          const angle = (i / SLOTS) * Math.PI * 2 - Math.PI / 2;
          const x = c + Math.cos(angle) * r;
          const y = c + Math.sin(angle) * r;
          const isHead = i === frame.head;
          const isTail = i === frame.tail;
          const seq = frame.filled[i];

          return (
            <g key={i}>
              <rect
                x={x - 11}
                y={y - 11}
                width={22}
                height={22}
                fill={seq ? "var(--dg-commit)" : "transparent"}
                fillOpacity={seq ? 0.18 : 0}
                stroke={
                  isHead
                    ? "var(--dg-active)"
                    : isTail
                      ? "var(--dg-flight)"
                      : seq
                        ? "var(--dg-commit)"
                        : "var(--dg-idle)"
                }
                strokeWidth={isHead || isTail ? 1.5 : 1}
                style={{ transition: "all 260ms cubic-bezier(0.4,0,0.2,1)" }}
              />
              <text
                x={x}
                y={y + 3.5}
                textAnchor="middle"
                fontSize="9"
                fontFamily="var(--font-mono), monospace"
                fill={seq ? "var(--dg-commit)" : "rgb(var(--c-dim))"}
              >
                {seq ?? i}
              </text>
            </g>
          );
        })}

        {/* pointer labels at the centre */}
        <text
          x={c}
          y={c - 6}
          textAnchor="middle"
          fontSize="9"
          fontFamily="var(--font-mono), monospace"
          fill="var(--dg-active)"
          letterSpacing="1"
        >
          HEAD {frame.head}
        </text>
        <text
          x={c}
          y={c + 10}
          textAnchor="middle"
          fontSize="9"
          fontFamily="var(--font-mono), monospace"
          fill="var(--dg-flight)"
          letterSpacing="1"
        >
          TAIL {frame.tail}
        </text>
      </svg>
    </DiagramFrame>
  );
}
