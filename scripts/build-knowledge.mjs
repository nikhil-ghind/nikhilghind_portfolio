/**
 * Builds the chatbot's knowledge base.
 *
 * Pulls every non-fork repository from GitHub and merges it with the site's
 * own content files into a single plain-text document, written to
 * content/knowledge.generated.ts.
 *
 * Generated at build time on purpose: the chat route then needs no GitHub
 * calls at runtime, so it cannot be slowed or rate-limited by them.
 *
 *   npm run build:knowledge
 */
import { writeFileSync, readFileSync } from "node:fs";

const USER = "nikhil-ghind";

async function repos() {
  const out = [];
  for (let page = 1; page <= 3; page++) {
    const res = await fetch(
      `https://api.github.com/users/${USER}/repos?per_page=100&page=${page}&sort=pushed`,
      { headers: { Accept: "application/vnd.github+json" } }
    );
    if (!res.ok) throw new Error(`GitHub ${res.status}: ${await res.text()}`);
    const batch = await res.json();
    if (!batch.length) break;
    out.push(...batch);
  }
  return out
    .filter((r) => !r.fork && r.size > 0)
    .map((r) => ({
      name: r.name,
      language: r.language,
      description: r.description,
      topics: r.topics ?? [],
      url: r.html_url,
      pushed: r.pushed_at?.slice(0, 7),
    }));
}

/** Pulls the string literals out of a content file without importing TS. */
function extract(file) {
  return readFileSync(new URL(`../content/${file}`, import.meta.url), "utf8");
}

function section(title, body) {
  return `\n## ${title}\n${body.trim()}\n`;
}

const rs = await repos();

const repoLines = rs
  .map((r) => {
    const bits = [`- ${r.name}`];
    if (r.language) bits.push(`[${r.language}]`);
    bits.push(`— ${r.description ?? "no description on GitHub"}`);
    if (r.topics.length) bits.push(`(topics: ${r.topics.join(", ")})`);
    bits.push(`${r.url}`);
    return bits.join(" ");
  })
  .join("\n");

/* The site's own copy is the source of truth for anything about Nikhil
   himself; the raw TS is included so nothing has to be transcribed by hand
   and drift out of date. */
const profile = extract("profile.ts");
const work = extract("work.ts");
const projects = extract("projects.ts");

const strip = (src) =>
  src
    .replace(/\/\*\*[\s\S]*?\*\//g, "")
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/^\s*\/\/.*$/gm, "")
    .replace(/^import .*$/gm, "")
    .replace(/^export type[\s\S]*?^};$/gm, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

const doc = [
  `# Knowledge base — ${USER}`,
  `Generated from the site content and the public GitHub profile.`,
  section("Profile, experience, education and decisions", strip(profile)),
  section("Selected work (detailed write-ups)", strip(work)),
  section("Curated project catalogue shown on the site", strip(projects)),
  section(
    `All public repositories (${rs.length})`,
    `Every non-fork repository with content, newest first:\n${repoLines}`
  ),
].join("\n");

const out = `/**
 * GENERATED FILE — do not edit by hand.
 * Run \`npm run build:knowledge\` to refresh from GitHub and content/.
 *
 * Repositories: ${rs.length}
 * Characters:   ${doc.length}
 */

export const KNOWLEDGE = ${JSON.stringify(doc)};

export const REPO_COUNT = ${rs.length};
`;

writeFileSync(new URL("../content/knowledge.generated.ts", import.meta.url), out);
console.log(`wrote knowledge base: ${rs.length} repos, ${doc.length} chars`);
