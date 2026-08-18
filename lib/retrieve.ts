import { KNOWLEDGE } from "@/content/knowledge.generated";

/**
 * Retrieval over the knowledge base.
 *
 * The whole document used to ship on every request — about 15k tokens. This
 * scores it per question and sends only what matches, which cuts a typical
 * request by well over 90%.
 *
 * Deliberately keyword-based rather than embedding-based: it needs no second
 * API call, no vector store and no network, so retrieval stays pure in-memory
 * CPU on data the function already has loaded.
 *
 * Scoring is BM25-ish — term frequency saturated so a chunk cannot win by
 * repeating one word, and rare terms weighted above common ones.
 */

export type Chunk = { heading: string; text: string };

/* ---------------------------------------------------------------- chunking */

function buildChunks(): Chunk[] {
  const chunks: Chunk[] = [];
  let heading = "General";

  for (const block of KNOWLEDGE.split("\n")) {
    const line = block.trim();
    if (!line) continue;

    if (line.startsWith("## ")) {
      heading = line.slice(3).trim();
      continue;
    }
    // Repo lines and résumé bullets are already one fact each; longer prose
    // blocks are kept whole so a sentence never loses its context.
    chunks.push({ heading, text: line });
  }
  return chunks;
}

const CHUNKS = buildChunks();

/* --------------------------------------------------------------- scoring */

const STOP = new Set(
  "a an and are as at be by for from has have he his how i in is it its of on or that the their this to was what when where which who why with you your do does did can could would should about tell me".split(
    " "
  )
);

function terms(s: string): string[] {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9+#.\s-]/g, " ")
    .split(/[\s.]+/)
    .map((t) => t.replace(/^-+|-+$/g, ""))
    .filter((t) => t.length > 1 && !STOP.has(t));
}

/** How many chunks contain each term — rare terms should count for more. */
const DF = new Map<string, number>();
for (const c of CHUNKS) {
  const seen: Record<string, true> = {};
  for (const t of terms(c.heading + " " + c.text)) {
    if (seen[t]) continue;
    seen[t] = true;
    DF.set(t, (DF.get(t) ?? 0) + 1);
  }
}
const N = CHUNKS.length;

function score(chunk: Chunk, queryTerms: string[]): number {
  const text = (chunk.heading + " " + chunk.text).toLowerCase();
  const words = terms(text);
  if (!words.length) return 0;

  let total = 0;
  for (const q of queryTerms) {
    let tf = 0;
    for (const w of words) {
      if (w === q) tf += 1;
      else if (w.length > 3 && (w.startsWith(q) || q.startsWith(w))) tf += 0.5;
    }
    if (!tf) continue;

    const df = DF.get(q) ?? 1;
    const idf = Math.log(1 + (N - df + 0.5) / (df + 0.5));
    // saturate: the fourth mention of a word adds almost nothing
    total += idf * ((tf * 2.2) / (tf + 1.2));
  }

  // slight preference for the hand-written answers, which are authoritative
  if (chunk.heading.startsWith("Hand-written")) total *= 1.6;
  return total;
}

/* ---------------------------------------------------------------- selection */

/** Sections always included regardless of the question, so the model never
 *  loses the basics — who this is and how to reach him. */
const ALWAYS = ["Hand-written"];

export function retrieve(question: string, budgetChars = 9000): string {
  const q = terms(question);
  if (!q.length) return KNOWLEDGE.slice(0, budgetChars);

  const ranked = CHUNKS.map((c) => ({ c, s: score(c, q) }))
    .filter((r) => r.s > 0)
    .sort((a, b) => b.s - a.s);

  const picked: Chunk[] = [];
  let used = 0;

  // the authoritative answers come first, then the best matches
  for (const c of CHUNKS) {
    if (!ALWAYS.some((h) => c.heading.startsWith(h))) continue;
    if (used + c.text.length > budgetChars * 0.4) break;
    picked.push(c);
    used += c.text.length;
  }

  for (const { c } of ranked) {
    if (picked.includes(c)) continue;
    if (used + c.text.length > budgetChars) break;
    picked.push(c);
    used += c.text.length;
  }

  if (!picked.length) return KNOWLEDGE.slice(0, budgetChars);

  // regroup under headings so the model sees structure, not a flat list
  const byHeading = new Map<string, string[]>();
  for (const c of picked) {
    if (!byHeading.has(c.heading)) byHeading.set(c.heading, []);
    byHeading.get(c.heading)!.push(c.text);
  }

  return Array.from(byHeading)
    .map(([h, lines]) => `## ${h}\n${lines.join("\n")}`)
    .join("\n\n");
}

export const CHUNK_COUNT = CHUNKS.length;
