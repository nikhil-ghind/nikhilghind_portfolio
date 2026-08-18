/**
 * Builds the chatbot's knowledge base.
 *
 * Merges four sources into one plain-text document at
 * content/knowledge.generated.ts:
 *
 *   1. every non-fork GitHub repository
 *   2. the site's own content files
 *   3. the résumé PDF, read as text
 *   4. content/memory.ts — the hand-written facts
 *
 * LinkedIn is deliberately absent. It returns HTTP 999 to any non-approved
 * client and its robots.txt prohibits automated access outright, so it cannot
 * be fetched here. To include it, export your own profile from LinkedIn
 * (Profile → Resources → Save to PDF) and drop it in as linkedin.pdf; the
 * loader below will pick it up.
 *
 * Generated at build time on purpose: the chat route then needs no GitHub
 * calls at runtime, so it cannot be slowed or rate-limited by them.
 *
 *   npm run build:knowledge
 */
import { writeFileSync, readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";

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

/**
 * Strips contact details we do not want the assistant repeating. The résumé
 * carries a phone number and an older address; the assistant should only ever
 * hand out the current email.
 */
function redact(text) {
  return text
    .replace(/\+?\d[\d\s().-]{9,}\d/g, "[phone number withheld]")
    .replace(/nikhilghind19@gmail\.com/g, "nikhilghind29@gmail.com");
}

/** Reads a PDF as text if it exists and pdftotext is available. */
function pdfText(path) {
  try {
    return execFileSync("pdftotext", ["-layout", path, "-"], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    });
  } catch {
    return null;
  }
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
/**
 * Renders memory.ts as flat question/answer lines. Including the raw source
 * would put TypeScript syntax in front of the model and, worse, split one
 * answer across several retrieval chunks.
 */
function memoryEntries() {
  const src = extract("memory.ts");
  const body = src.slice(src.indexOf("export const memory"));
  const out = [];
  const re =
    /\{\s*q:\s*"((?:[^"\\]|\\.)*)",\s*a:\s*"((?:[^"\\]|\\.)*)",(?:\s*aka:\s*\[([^\]]*)\],?)?\s*\}/g;
  let m;
  while ((m = re.exec(body))) {
    const q = m[1].replace(/\\"/g, '"');
    const a = m[2].replace(/\\"/g, '"');
    if (a.startsWith("TODO")) continue; // unanswered: let the model say it does not know
    const aka = (m[3] ?? "")
      .split(",")
      .map((x) => x.trim().replace(/^"|"$/g, ""))
      .filter(Boolean);
    out.push(
      `Q: ${q}${aka.length ? ` (also asked as: ${aka.join(", ")})` : ""}\nA: ${a}`
    );
  }
  return out;
}

const memory = memoryEntries();

const resume = pdfText(
  new URL("../public/nikhil-ghind-resume.pdf", import.meta.url).pathname
);

/* Optional: an exported LinkedIn profile, if one has been added. */
const linkedin = pdfText(
  new URL("../public/linkedin.pdf", import.meta.url).pathname
);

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
  `Generated from the site content, the résumé, and the public GitHub profile.`,
  memory.length
    ? section(
        "Hand-written answers (highest priority — prefer these over anything below)",
        memory.join("\n\n")
      )
    : "",
  resume ? section("Résumé (full text)", redact(resume)) : "",
  linkedin ? section("LinkedIn profile (exported)", redact(linkedin)) : "",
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
console.log(
  [
    `wrote knowledge base: ${doc.length} chars`,
    `  repos    ${rs.length}`,
    `  memory   ${memory.length} answered entries`,
    `  résumé   ${resume ? `${resume.length} chars` : "NOT FOUND"}`,
    `  linkedin ${linkedin ? `${linkedin.length} chars` : "not supplied (see header)"}`,
  ].join("\n")
);
