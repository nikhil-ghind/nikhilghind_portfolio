"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { Crosshairs } from "./primitives";
import { ChatMarkdown } from "./chat-markdown";

/**
 * Portfolio assistant.
 *
 * A panel anchored bottom-left, deliberately opposite the back-to-top control
 * so the two never overlap. Styled as another instrument in the page's
 * technical vocabulary rather than a product support widget.
 */

type Msg = { role: "user" | "assistant"; content: string };

const SUGGESTIONS = [
  "What has he built in C++?",
  "Tell me about the NetApp work",
  "Which projects use Kafka?",
];

export function Chat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [messages, busy]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen((wasOpen) => {
        if (wasOpen) triggerRef.current?.focus();
        return false;
      });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  async function send(text: string) {
    const question = text.trim();
    if (!question || busy) return;

    const next = [...messages, { role: "user" as const, content: question }];
    setMessages(next);
    setInput("");
    setBusy(true);
    setError(null);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data?.error ?? "Something went wrong.");
        return;
      }
      setMessages((m) => [...m, { role: "assistant", content: data.reply }]);
    } catch {
      setError("Could not reach the assistant. Check your connection.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="chat-panel"
        /* icon-only on a phone, where a labelled pill collides with content */
        aria-label={open ? "Close assistant" : "Ask about Nikhil"}
        className={cn(
          "fixed bottom-6 left-6 z-nav flex h-11 items-center justify-center",
          "w-11 sm:w-auto sm:gap-2.5 sm:px-4",
          "border border-line/20 bg-base/85 backdrop-blur-md",
          "font-mono text-nano uppercase tracking-code text-dim",
          "transition-colors duration-300 hover:border-line/40 hover:text-fg"
        )}
      >
        <span className="sm:hidden" aria-hidden>
          {open ? <CloseIcon /> : <ChatIcon />}
        </span>

        <span
          className="hidden h-1.5 w-1.5 rounded-pill sm:block"
          style={{ background: "var(--dg-commit)" }}
          aria-hidden
        />
        <span className="hidden sm:inline">
          {open ? "Close" : "Ask about Nikhil"}
        </span>
      </button>

      <div
        id="chat-panel"
        role="dialog"
        aria-label="Portfolio assistant"
        aria-modal="false"
        className={cn(
          "structural-border fixed bottom-20 left-6 z-nav flex w-[min(380px,calc(100vw-3rem))] flex-col",
          "bg-base/95 backdrop-blur-md",
          "origin-bottom-left transition-all duration-300 ease-standard",
          open
            ? "visible translate-y-0 opacity-100"
            : "invisible translate-y-2 opacity-0"
        )}
      >
        <Crosshairs />
        <span className="tech-label -top-2 left-4">assistant</span>

        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Collapse assistant"
          className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center text-dim transition-colors duration-200 hover:text-fg"
        >
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path
              d="M6 6l12 12M18 6L6 18"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </button>

        <div
          ref={logRef}
          className="max-h-[min(420px,50vh)] overflow-y-auto p-5 pt-7"
          aria-live="polite"
        >
          {messages.length === 0 && !error && (
            <div>
              <p className="mb-4 text-small text-dim">
                Ask about Nikhil&apos;s experience, projects or the code on his
                GitHub. Answers come only from what is on this site.
              </p>
              <ul className="flex flex-col gap-1.5">
                {SUGGESTIONS.map((s) => (
                  <li key={s}>
                    <button
                      type="button"
                      onClick={() => send(s)}
                      className="w-full border border-line/12 px-3 py-2 text-left text-small text-dim transition-colors duration-200 hover:border-line/30 hover:text-fg"
                    >
                      {s}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex flex-col gap-4">
            {messages.map((m, i) => (
              <div key={i}>
                <p className="eyebrow mb-1.5">
                  {m.role === "user" ? "You" : "Assistant"}
                </p>
                {m.role === "user" ? (
                  <p className="whitespace-pre-wrap text-small text-fg">
                    {m.content}
                  </p>
                ) : (
                  <div className="text-small text-dim">
                    <ChatMarkdown text={m.content} />
                  </div>
                )}
              </div>
            ))}

            {busy && (
              <p className="eyebrow flex items-center gap-2">
                <span className="h-1.5 w-1.5 animate-pulse rounded-pill bg-accent" />
                thinking
              </p>
            )}

            {error && (
              <p
                className="border-l pl-3 text-small"
                style={{ borderColor: "var(--dg-drop)", color: "var(--dg-drop)" }}
              >
                {error}
              </p>
            )}
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
          className="flex gap-2 border-t border-line/10 p-3"
        >
          <label htmlFor="chat-input" className="sr-only">
            Ask a question about Nikhil
          </label>
          <input
            id="chat-input"
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            maxLength={800}
            placeholder="Ask a question…"
            disabled={busy}
            className="min-w-0 flex-1 bg-transparent px-2 text-small text-fg outline-none placeholder:text-dim/60 disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={busy || !input.trim()}
            className="h-8 shrink-0 border border-line/15 px-3 font-mono text-nano uppercase tracking-code text-fg transition-colors duration-200 hover:border-line/35 disabled:cursor-not-allowed disabled:text-dim"
          >
            Send
          </button>
        </form>
      </div>
    </>
  );
}

function ChatIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M6 6l12 12M18 6L6 18"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
