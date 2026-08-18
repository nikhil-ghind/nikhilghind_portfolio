"use client";

import { useState } from "react";
import { DiagramFrame, useDiagramPlayer } from "./diagram-frame";
import { cn } from "@/lib/utils";

/**
 * CloudPlay — GPU placement.
 *
 * Two allocators run the same arrival sequence side by side. First-fit
 * scatters sessions and strands capacity; best-fit keeps hosts dense, which is
 * what lets the autoscaler drain a host and hand it back.
 *
 * The lease step is the other half of the story: when a client dies without
 * signing off, its capacity self-releases rather than leaking.
 */

const CAPACITY = 8;
const HOSTS = 4;

type Session = { id: string; size: number; dead?: boolean };

const ARRIVALS: Session[] = [
  { id: "s1", size: 3 },
  { id: "s2", size: 2 },
  { id: "s3", size: 4 },
  { id: "s4", size: 2 },
  { id: "s5", size: 5 },
  { id: "s6", size: 3, dead: true },
  { id: "s7", size: 4 },
];

type Placement = { host: number; session: Session } | null;

/** Returns per-host session lists after n arrivals under the given strategy. */
function place(n: number, strategy: "first" | "best") {
  const hosts: Session[][] = Array.from({ length: HOSTS }, () => []);
  const used = () => hosts.map((h) => h.reduce((a, s) => a + s.size, 0));
  let last: Placement = null;

  for (let i = 0; i < n; i++) {
    const s = ARRIVALS[i];
    const u = used();
    let target = -1;

    if (strategy === "first") {
      target = u.findIndex((x) => x + s.size <= CAPACITY);
    } else {
      // best fit: the fullest host that still has room
      let bestRemaining = Infinity;
      u.forEach((x, h) => {
        const remaining = CAPACITY - x - s.size;
        if (remaining >= 0 && remaining < bestRemaining) {
          bestRemaining = remaining;
          target = h;
        }
      });
    }

    if (target >= 0) {
      hosts[target].push(s);
      last = { host: target, session: s };
    }
  }
  return { hosts, last };
}

/** After the lease step, the dead client's slot is reclaimed. */
function reclaim(hosts: Session[][]) {
  return hosts.map((h) => h.filter((s) => !s.dead));
}

const STEPS = ARRIVALS.length + 2; // arrivals, then lease lapse, then settled

export function BinPacking() {
  const { step, playing, speed, setSpeed, setStep, togglePlay, reset } =
    useDiagramPlayer(
    STEPS,
    1300
  );
  const [strategy, setStrategy] = useState<"first" | "best">("best");

  const arrivals = Math.min(step + 1, ARRIVALS.length);
  const afterLease = step >= ARRIVALS.length;
  const { hosts, last } = place(arrivals, strategy);
  const shown = afterLease ? reclaim(hosts) : hosts;

  const used = shown.map((h) => h.reduce((a, s) => a + s.size, 0));
  const free = used.reduce((a, u) => a + (CAPACITY - u), 0);
  const drained = used.filter((u) => u === 0).length;

  const note = afterLease
    ? step === ARRIVALS.length
      ? "s6 client vanished · heartbeat lease lapses · capacity self-releases"
      : `settled · ${free} GPU units free · ${drained} host${drained === 1 ? "" : "s"} fully drained and returnable`
    : last
      ? `${last.session.id} needs ${last.session.size} → host ${last.host + 1} (${strategy === "best" ? "fullest host that fits" : "first host that fits"})`
      : "waiting for arrivals";

  return (
    <DiagramFrame
      label="gpu placement"
      status={note}
      steps={STEPS}
      step={step}
      onStep={setStep}
      onReset={reset}
      playing={playing}
      onTogglePlay={togglePlay}
      speed={speed}
      onSpeedChange={setSpeed}
      actions={
        <div className="flex items-center gap-1 border border-line/15 p-0.5">
          {(["best", "first"] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStrategy(s)}
              aria-pressed={strategy === s}
              className={cn(
                "h-7 px-2.5 font-mono text-nano uppercase tracking-code transition-colors duration-200",
                strategy === s
                  ? "bg-accent text-base"
                  : "text-dim hover:text-fg"
              )}
            >
              {s} fit
            </button>
          ))}
        </div>
      }
      legend={[
        { color: "var(--dg-commit)", label: "running session" },
        { color: "var(--dg-active)", label: "just placed" },
        { color: "var(--dg-idle)", label: "free capacity" },
      ]}
      caption="Seven sessions arrive against four 8-unit GPU hosts. Switch the allocator to compare: first fit spreads load and strands capacity across every host, while best fit packs hosts densely so whole machines drain and can be handed back to the pool."
    >
      <div className="grid min-w-[480px] grid-cols-4 gap-3">
        {shown.map((host, h) => {
          const u = used[h];
          return (
            <div key={h} className="border border-line/12 p-3">
              <div className="mb-2.5 flex items-baseline justify-between">
                <span className="eyebrow">gpu-{h + 1}</span>
                <span
                  className="font-mono text-nano"
                  style={{
                    color: u === 0 ? "rgb(var(--c-dim))" : "var(--dg-commit)",
                  }}
                >
                  {u}/{CAPACITY}
                </span>
              </div>

              {/* capacity column, filled bottom-up */}
              <div className="flex flex-col-reverse gap-[3px]">
                {Array.from({ length: CAPACITY }, (_, unit) => {
                  let owner: Session | undefined;
                  let acc = 0;
                  for (const s of host) {
                    if (unit >= acc && unit < acc + s.size) {
                      owner = s;
                      break;
                    }
                    acc += s.size;
                  }
                  const isNew =
                    !afterLease && owner && last?.session.id === owner.id;
                  return (
                    <div
                      key={unit}
                      className="h-3.5 transition-all duration-300"
                      style={{
                        background: owner
                          ? isNew
                            ? "var(--dg-active)"
                            : "color-mix(in srgb, var(--dg-commit) 45%, transparent)"
                          : "var(--dg-idle)",
                      }}
                    />
                  );
                })}
              </div>

              <div className="mt-2.5 flex flex-wrap gap-1">
                {host.map((s) => (
                  <span
                    key={s.id}
                    className="font-mono text-nano"
                    style={{
                      color:
                        last?.session.id === s.id && !afterLease
                          ? "var(--dg-active)"
                          : "rgb(var(--c-dim))",
                    }}
                  >
                    {s.id}
                  </span>
                ))}
                {host.length === 0 && (
                  <span className="font-mono text-nano text-dim/50">idle</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </DiagramFrame>
  );
}
