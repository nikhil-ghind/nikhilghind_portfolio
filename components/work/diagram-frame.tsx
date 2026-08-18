"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { Crosshairs } from "@/components/site/primitives";

/**
 * Shared shell for the interactive diagrams: framed panel, mono title, a
 * transport control row, a state legend, and a caption explaining what the
 * reader is looking at.
 *
 * Every diagram is driven by a single integer step, so the shell can own
 * playback and each diagram only has to render a given step.
 */
export function DiagramFrame({
  label,
  caption,
  legend,
  status,
  steps,
  step,
  onStep,
  onReset,
  playing,
  onTogglePlay,
  speed,
  onSpeedChange,
  children,
  actions,
}: {
  label: string;
  caption: string;
  legend?: { color: string; label: string }[];
  status?: string;
  steps: number;
  step: number;
  onStep: (next: number) => void;
  onReset: () => void;
  playing: boolean;
  onTogglePlay: () => void;
  speed?: number;
  onSpeedChange?: (n: number) => void;
  children: React.ReactNode;
  actions?: React.ReactNode;
}) {
  const region = useRef<HTMLElement>(null);

  // Arrow keys step, space toggles playback — but only while the diagram has
  // focus, so they never hijack normal page scrolling.
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      onStep((step + 1) % steps);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      onStep((step - 1 + steps) % steps);
    } else if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      onTogglePlay();
    }
  };
  return (
    <figure
      ref={region}
      tabIndex={0}
      onKeyDown={onKeyDown}
      role="group"
      aria-label={`${label} — interactive diagram`}
      className="structural-border group my-4 focus:outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-accent/60"
    >
      <Crosshairs />
      <span className="tech-label -top-2 left-6">{label}</span>

      <div className="p-6 pt-9 sm:p-8 sm:pt-10">
        <div className="mb-6 overflow-x-auto">{children}</div>

        {/* transport */}
        <div className="flex flex-wrap items-center gap-2 border-t border-line/10 pt-5">
          <ControlButton
            onClick={() => onStep((step - 1 + steps) % steps)}
            label="Previous step"
          >
            <span aria-hidden>&#9664;</span>
          </ControlButton>

          <ControlButton onClick={onTogglePlay} wide label={playing ? "Pause" : "Play"}>
            {playing ? "Pause" : "Play"}
          </ControlButton>

          <ControlButton
            onClick={() => onStep((step + 1) % steps)}
            label="Next step"
          >
            <span aria-hidden>&#9654;</span>
          </ControlButton>

          <ControlButton onClick={onReset} label="Reset to first step">
            Reset
          </ControlButton>

          {onSpeedChange && (
            <div className="flex items-center gap-1 border border-line/15 p-0.5">
              {([0.5, 1, 2] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => onSpeedChange(s)}
                  aria-pressed={speed === s}
                  aria-label={`${s}x speed`}
                  className={cn(
                    "h-7 px-2 font-mono text-nano uppercase tracking-code transition-colors duration-200",
                    speed === s ? "bg-accent text-base" : "text-dim hover:text-fg"
                  )}
                >
                  {s}&times;
                </button>
              ))}
            </div>
          )}

          {actions}

          <span className="ml-auto font-mono text-nano uppercase tracking-code text-dim">
            {String(step + 1).padStart(2, "0")} / {String(steps).padStart(2, "0")}
          </span>
        </div>

        {/* step scrubber */}
        <div className="mt-3 flex gap-1" role="group" aria-label="Diagram step">
          {Array.from({ length: steps }, (_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Step ${i + 1}`}
              aria-current={i === step}
              onClick={() => onStep(i)}
              className={cn(
                "h-1 flex-1 transition-colors duration-200",
                i === step ? "bg-accent" : i < step ? "bg-line/25" : "bg-line/10"
              )}
            />
          ))}
        </div>

        {status && (
          <p
            aria-live="polite"
            className="mt-5 font-mono text-micro text-fg"
          >
            <span className="text-dim">$ </span>
            {status}
          </p>
        )}

        {legend && legend.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
            {legend.map((l) => (
              <li key={l.label} className="flex items-center gap-2">
                <span
                  className="h-2 w-2 shrink-0"
                  style={{ background: l.color }}
                  aria-hidden
                />
                <span className="eyebrow">{l.label}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <figcaption className="flex flex-wrap items-baseline gap-x-6 gap-y-2 border-t border-line/10 px-6 py-4 sm:px-8">
        <span className="max-w-[70ch] text-small text-dim">{caption}</span>
        <span className="ml-auto shrink-0 eyebrow whitespace-nowrap">
          focus + &#8592; &#8594; to step
        </span>
      </figcaption>
    </figure>
  );
}

function ControlButton({
  onClick,
  disabled,
  wide,
  label,
  children,
}: {
  onClick: () => void;
  disabled?: boolean;
  wide?: boolean;
  label?: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className={cn(
        "h-8 border border-line/15 px-3 font-mono text-nano uppercase tracking-code text-fg",
        "transition-colors duration-200 hover:border-line/35 hover:bg-line/[0.04]",
        "disabled:cursor-not-allowed disabled:text-dim disabled:hover:border-line/15 disabled:hover:bg-transparent",
        wide && "min-w-[64px]"
      )}
    >
      {children}
    </button>
  );
}

/**
 * Playback clock. Starts paused when the reader prefers reduced motion, so a
 * diagram never animates unasked — the step controls still work.
 */
export function useDiagramPlayer(steps: number, intervalMs = 1100) {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);
  const [speed, setSpeed] = useState(1);
  const frame = useRef<ReturnType<typeof setInterval>>();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setPlaying(!reduced);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!playing) return;
    frame.current = setInterval(
      () => setStep((s) => (s + 1) % steps),
      intervalMs / speed
    );
    return () => clearInterval(frame.current);
  }, [playing, steps, intervalMs, speed]);

  return {
    step,
    playing: ready && playing,
    speed,
    setSpeed,
    setStep: (n: number) => {
      setPlaying(false);
      setStep(n);
    },
    togglePlay: () => setPlaying((p) => !p),
    reset: () => {
      setPlaying(false);
      setStep(0);
    },
  };
}
