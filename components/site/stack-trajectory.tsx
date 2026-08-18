"use client";

import { useState } from "react";
import { profile } from "@/content/profile";
import { cn } from "@/lib/utils";

/**
 * Career as a descent through the stack.
 *
 * Rows are layers of a computing system, top to bottom; columns are eras of
 * work. A filled cell means that era operated at that layer, so the diagonal
 * drift from the product surface toward the hardware is the whole point — it
 * shows the trajectory the prose only claims.
 *
 * Hovering or focusing an era isolates it and swaps in its detail line.
 */
export function StackTrajectory() {
  const { layers, eras } = profile.about.stack;
  const [active, setActive] = useState<string | null>(null);
  const current = eras.find((e) => e.id === active);

  return (
    <div className="structural-border group/stack p-5 sm:p-6">
      <span className="tech-label -top-2 left-5">depth over time</span>

      <div className="mt-3 overflow-x-auto">
        <div className="min-w-[420px]">
          {/* era headers */}
          <div
            className="grid gap-x-2"
            style={{
              gridTemplateColumns: `130px repeat(${eras.length}, minmax(0,1fr))`,
            }}
          >
            <span />
            {eras.map((era) => (
              <button
                key={era.id}
                type="button"
                onMouseEnter={() => setActive(era.id)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(era.id)}
                onBlur={() => setActive(null)}
                onClick={() => setActive(active === era.id ? null : era.id)}
                aria-pressed={active === era.id}
                className={cn(
                  "pb-3 text-left transition-colors duration-300",
                  active && active !== era.id ? "opacity-35" : "opacity-100"
                )}
              >
                <span className="block font-mono text-nano uppercase tracking-code text-fg">
                  {era.short}
                </span>
                <span className="mt-1 block font-mono text-nano text-dim">
                  {era.window}
                </span>
              </button>
            ))}
          </div>

          {/* layer rows */}
          <div className="flex flex-col gap-[3px]">
            {layers.map((layer) => {
              const rowActive = current?.layers.includes(layer.id);
              return (
                <div
                  key={layer.id}
                  className="grid items-center gap-x-2"
                  style={{
                    gridTemplateColumns: `130px repeat(${eras.length}, minmax(0,1fr))`,
                  }}
                >
                  <div className="py-1.5 pr-3">
                    <p
                      className={cn(
                        "font-mono text-nano uppercase tracking-code transition-colors duration-300",
                        current
                          ? rowActive
                            ? "text-fg"
                            : "text-dim/40"
                          : "text-dim"
                      )}
                    >
                      {layer.label}
                    </p>
                  </div>

                  {eras.map((era) => {
                    const on = era.layers.includes(layer.id);
                    const dimmed = active !== null && active !== era.id;
                    return (
                      <div
                        key={era.id}
                        className="h-7 transition-all duration-300"
                        style={{
                          background: on
                            ? dimmed
                              ? "color-mix(in srgb, var(--dg-commit) 16%, transparent)"
                              : "color-mix(in srgb, var(--dg-commit) 48%, transparent)"
                            : "var(--dg-idle)",
                          opacity: on ? 1 : dimmed ? 0.35 : 0.6,
                        }}
                      />
                    );
                  })}
                </div>
              );
            })}
          </div>

          {/* axis note */}
          <div className="mt-3 flex items-center justify-between">
            <span className="eyebrow">surface</span>
            <span className="h-px flex-1 bg-line/10 mx-3" aria-hidden />
            <span className="eyebrow">metal</span>
          </div>
        </div>
      </div>

      {/* detail line, swapped on hover */}
      <p
        aria-live="polite"
        className="mt-5 min-h-[3.25rem] border-t border-line/10 pt-4 text-small text-dim"
      >
        {current ? (
          <>
            <span className="text-fg">{current.org}</span> · {current.window} —{" "}
            {current.detail}
          </>
        ) : (
          "Each column is a stretch of work; each filled row is a layer it touched. Hover a column for detail."
        )}
      </p>
    </div>
  );
}
