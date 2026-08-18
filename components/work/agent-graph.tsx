"use client";

import { useState } from "react";
import { DiagramFrame, useDiagramPlayer } from "./diagram-frame";
import { cn } from "@/lib/utils";

/**
 * Pythia — the agent state machine.
 *
 * The point of the graph is the edge most RAG pipelines lack: reflect can send
 * the query back to retrieve. Toggle the context quality to watch that loop
 * fire instead of generating from weak evidence.
 */

type NodeId = "route" | "retrieve" | "reflect" | "generate" | "answer";

const NODES: { id: NodeId; label: string; sub: string; x: number }[] = [
  { id: "route", label: "Route", sub: "classify intent", x: 0 },
  { id: "retrieve", label: "Retrieve", sub: "pinecone · 500k chunks", x: 1 },
  { id: "reflect", label: "Reflect", sub: "score the context", x: 2 },
  { id: "generate", label: "Generate", sub: "grounded + cited", x: 3 },
  { id: "answer", label: "Answer", sub: "inline citations", x: 4 },
];

type Frame = { active: NodeId; edge?: string; note: string; loop?: boolean };

const STRONG: Frame[] = [
  { active: "route", note: "query in · router picks the retrieval strategy" },
  { active: "retrieve", edge: "route-retrieve", note: "dense search over 500k+ chunks via MCP tool call" },
  { active: "reflect", edge: "retrieve-reflect", note: "scoring retrieved context · confidence high" },
  { active: "generate", edge: "reflect-generate", note: "context sufficient → generate" },
  { active: "answer", edge: "generate-answer", note: "answer grounded, citations attached" },
];

const WEAK: Frame[] = [
  { active: "route", note: "query in · router picks the retrieval strategy" },
  { active: "retrieve", edge: "route-retrieve", note: "dense search over 500k+ chunks via MCP tool call" },
  { active: "reflect", edge: "retrieve-reflect", note: "scoring retrieved context · confidence LOW" },
  { active: "retrieve", edge: "reflect-retrieve", loop: true, note: "self-correction · re-query with a reformulated prompt" },
  { active: "reflect", edge: "retrieve-reflect", note: "scoring again · confidence now sufficient" },
  { active: "generate", edge: "reflect-generate", note: "context sufficient → generate" },
  { active: "answer", edge: "generate-answer", note: "answer grounded, citations attached" },
];

export function AgentGraph() {
  const [weak, setWeak] = useState(true);
  const frames = weak ? WEAK : STRONG;
  const { step, playing, speed, setSpeed, setStep, togglePlay, reset } =
    useDiagramPlayer(
    frames.length,
    1250
  );
  const i = Math.min(step, frames.length - 1);
  const f = frames[i];

  const W = 620;
  const H = 190;
  const colW = W / NODES.length;
  const cx = (x: number) => colW * x + colW / 2;
  const cy = 62;

  return (
    <DiagramFrame
      label="agent state machine"
      status={f.note}
      steps={frames.length}
      step={i}
      onStep={setStep}
      onReset={reset}
      playing={playing}
      onTogglePlay={togglePlay}
      speed={speed}
      onSpeedChange={setSpeed}
      actions={
        <div className="flex items-center gap-1 border border-line/15 p-0.5">
          {([
            ["weak", true],
            ["strong", false],
          ] as const).map(([label, val]) => (
            <button
              key={label}
              type="button"
              onClick={() => {
                setWeak(val);
                reset();
              }}
              aria-pressed={weak === val}
              className={cn(
                "h-7 px-2.5 font-mono text-nano uppercase tracking-code transition-colors duration-200",
                weak === val ? "bg-accent text-base" : "text-dim hover:text-fg"
              )}
            >
              {label} context
            </button>
          ))}
        </div>
      }
      legend={[
        { color: "var(--dg-active)", label: "active node" },
        { color: "var(--dg-flight)", label: "traversed edge" },
        { color: "var(--dg-drop)", label: "self-correction loop" },
      ]}
      caption="Most RAG pipelines are a straight line: retrieve once, then generate whatever that returned. The reflect node scores its own context first, and on low confidence sends the query back to retrieve with a reformulation — so a thin first search produces a second attempt rather than a confident wrong answer."
    >
      <svg
        width={W}
        height={H}
        viewBox={`0 0 ${W} ${H}`}
        className="mx-auto min-w-[560px]"
        role="img"
        aria-label={`Agent state: ${f.note}`}
      >
        {/* forward edges */}
        {NODES.slice(0, -1).map((n, idx) => {
          const from = cx(n.x) + 42;
          const to = cx(NODES[idx + 1].x) - 42;
          const id = `${n.id}-${NODES[idx + 1].id}`;
          const on = f.edge === id;
          return (
            <g key={id}>
              <line
                x1={from}
                y1={cy}
                x2={to}
                y2={cy}
                stroke={on ? "var(--dg-flight)" : "var(--dg-idle)"}
                strokeWidth={on ? 1.5 : 1}
                style={{ transition: "stroke 250ms" }}
              />
              <polygon
                points={`${to},${cy} ${to - 5},${cy - 3} ${to - 5},${cy + 3}`}
                fill={on ? "var(--dg-flight)" : "var(--dg-idle)"}
                style={{ transition: "fill 250ms" }}
              />
            </g>
          );
        })}

        {/* the self-correction edge: reflect -> retrieve */}
        <g>
          <path
            d={`M ${cx(2)} ${cy + 30} C ${cx(2)} ${cy + 74}, ${cx(1)} ${cy + 74}, ${cx(1)} ${cy + 30}`}
            fill="none"
            stroke={f.loop ? "var(--dg-drop)" : "var(--dg-idle)"}
            strokeWidth={f.loop ? 1.5 : 1}
            strokeDasharray="3 3"
            style={{ transition: "stroke 250ms" }}
          />
          <polygon
            points={`${cx(1)},${cy + 30} ${cx(1) - 3},${cy + 37} ${cx(1) + 3},${cy + 37}`}
            fill={f.loop ? "var(--dg-drop)" : "var(--dg-idle)"}
            style={{ transition: "fill 250ms" }}
          />
          <text
            x={(cx(1) + cx(2)) / 2}
            y={cy + 90}
            textAnchor="middle"
            fontSize="9"
            fontFamily="var(--font-mono), monospace"
            letterSpacing="1"
            fill={f.loop ? "var(--dg-drop)" : "rgb(var(--c-dim))"}
            style={{ transition: "fill 250ms" }}
          >
            LOW CONFIDENCE → RE-QUERY
          </text>
        </g>

        {/* nodes */}
        {NODES.map((n) => {
          const on = f.active === n.id;
          return (
            <g key={n.id}>
              <rect
                x={cx(n.x) - 42}
                y={cy - 20}
                width={84}
                height={40}
                fill={on ? "rgb(var(--c-line) / 0.06)" : "transparent"}
                stroke={on ? "var(--dg-active)" : "var(--dg-idle)"}
                strokeWidth={on ? 1.5 : 1}
                style={{ transition: "all 250ms" }}
              />
              <text
                x={cx(n.x)}
                y={cy - 2}
                textAnchor="middle"
                fontSize="11"
                fontFamily="var(--font-inter), sans-serif"
                fill={on ? "var(--dg-active)" : "rgb(var(--c-dim))"}
                style={{ transition: "fill 250ms" }}
              >
                {n.label}
              </text>
              <text
                x={cx(n.x)}
                y={cy + 12}
                textAnchor="middle"
                fontSize="7.5"
                fontFamily="var(--font-mono), monospace"
                fill="rgb(var(--c-dim))"
                opacity="0.75"
              >
                {n.sub}
              </text>
            </g>
          );
        })}
      </svg>
    </DiagramFrame>
  );
}
