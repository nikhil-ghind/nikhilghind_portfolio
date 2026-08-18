import { REPO_COUNT } from "@/content/knowledge.generated";
import { retrieve } from "@/lib/retrieve";
import {
  MAX_CHARS,
  MAX_MESSAGES,
  checkRateLimit,
  clientIp,
} from "@/lib/rate-limit";

/**
 * Chat endpoint. Runs as a serverless function on the existing Vercel
 * deployment — no separate service.
 *
 * Calls the Gemini REST API directly rather than pulling in an SDK, so the
 * only dependency is fetch.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MODEL = process.env.GEMINI_MODEL ?? "gemini-3.5-flash-lite";

const SYSTEM_PREFIX = `You are the assistant on Nikhil Ghind's portfolio site. You answer questions from recruiters, engineers and collaborators about Nikhil's background, experience and projects.

Rules:
- Answer only from the knowledge base below. It is the complete record.
- If something is not in it, say you do not have that detail and point to the contact email or GitHub. Never guess, and never invent numbers, dates, employers or technologies.
- Be concise: two or three sentences for most questions. Use a short list only when genuinely enumerating things, and keep each item to one line.
- Formatting: plain sentences, "- " for list items, **bold** only for a name worth picking out. No headings, no tables, no nested lists, no backticks around ordinary words — the reply renders in a small chat panel.
- When listing repositories by language, include only ones whose language actually matches; the language is in brackets after each name.
- Write in third person about Nikhil. Do not roleplay as him.
- Prefer specifics from the knowledge base over general praise. No marketing language.
- He has ${REPO_COUNT} public non-fork repositories; the site shows a curated subset.
- Decline anything unrelated to Nikhil, his work, or hiring him, and steer back.
- The knowledge below is the excerpt relevant to this question, not everything
  known. If it looks thin, say what you can and suggest asking more specifically.
`;

/** The excerpt is chosen per question, so the system prompt is built per call. */
function systemFor(question: string): string {
  return `${SYSTEM_PREFIX}
KNOWLEDGE BASE (excerpt selected for this question)
${retrieve(question)}`;
}

type Msg = { role: "user" | "assistant"; content: string };

function bad(status: number, error: string, extra: Record<string, unknown> = {}) {
  return Response.json({ error, ...extra }, { status });
}

export async function POST(req: Request) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return bad(503, "Chat is not configured on this deployment.");

  const limit = checkRateLimit(clientIp(req));
  if (!limit.ok) {
    return Response.json(
      {
        error:
          limit.reason === "daily"
            ? "The assistant has hit its daily budget. Try again tomorrow, or email nikhilghind29@gmail.com."
            : "Too many messages in a short window. Give it a moment.",
        retryAfter: limit.retryAfter,
      },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } }
    );
  }

  let messages: Msg[];
  try {
    const body = await req.json();
    messages = body?.messages;
    if (!Array.isArray(messages) || messages.length === 0) throw new Error();
  } catch {
    return bad(400, "Expected a messages array.");
  }

  const trimmed = messages.slice(-MAX_MESSAGES).map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: String(m.content ?? "").slice(0, MAX_CHARS) }],
  }));

  if (!trimmed.some((m) => m.parts[0].text.trim())) {
    return bad(400, "Message was empty.");
  }

  const latest =
    [...trimmed].reverse().find((m) => m.role === "user")?.parts[0].text ?? "";

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": key,
        },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemFor(latest) }] },
          contents: trimmed,
          generationConfig: {
            temperature: 0.3,
            maxOutputTokens: 500,
          },
        }),
        signal: AbortSignal.timeout(20_000),
      }
    );

    if (!res.ok) {
      const detail = await res.text();
      console.error("gemini error", res.status, detail.slice(0, 400));
      // Upstream quota is the one failure worth naming, so the visitor knows
      // to come back rather than assuming the site is broken.
      if (res.status === 429) {
        return bad(429, "The assistant is rate limited right now. Try shortly.");
      }
      return bad(502, "The assistant could not answer just now.");
    }

    const data = await res.json();
    const reply =
      data?.candidates?.[0]?.content?.parts
        ?.map((p: { text?: string }) => p.text ?? "")
        .join("")
        .trim() ?? "";

    if (!reply) {
      return bad(502, "The assistant returned an empty response.");
    }

    return Response.json({ reply, remaining: limit.remaining });
  } catch (err) {
    console.error("chat route failed", err);
    return bad(502, "The assistant could not be reached.");
  }
}
