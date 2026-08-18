# nikhilghind portfolio — v2

A rebuild of the portfolio on a new visual system, adapted from
[danilorojas.design](https://www.danilorojas.design/)
(source: [`mdanilorojas/dr-cv`](https://github.com/mdanilorojas/dr-cv)).

The reference site is a hand-rolled TypeScript static-site generator. This repo
keeps **Next.js 14 + Tailwind** and ports the *design system* rather than the
build pipeline — the token set in `app/globals.css` is a direct port of the
live site's stylesheet.

## The theme in one paragraph

Monochrome and near-black: background `#030303`, panels `#0A0A0A`, text
`#EDEDED`, dim `#8A8A8A`. There is **no chromatic accent** — "accent" is pure
white in dark mode and near-black in light. The only colour in the entire
system is the blue reserved for *investing*-phase chips, marking live work
rather than settled fact. Emphasis is brightness, not hue.

The look is an engineering drawing: an 80px grid fading at the edges, hairline
`structural-border` frames with corner crosshairs, mono `tech-label` callouts
pinned onto border lines, inset-highlit `metric-card` tiles, and a soft glow
that tracks the cursor. Three typefaces: **Inter** (UI/headings), **JetBrains
Mono** (labels, metrics, terminal), **Source Serif 4** (essay copy).

**Dark is the default**, defined on `:root`. Light is opt-in via `html.light`
— the same mechanism the source site uses — toggled in the nav and persisted to
`localStorage`, with an inline script in `app/layout.tsx` applying it before
first paint so there's no flash.

> Note on provenance: the repo's `design-system/tokens-web.css` is a *stale
> light "warm paper" exploration* that the deployed site no longer uses. These
> tokens were read from the live site's inline stylesheet instead, which is the
> only authoritative source.

## Filling in content

**All copy lives in three files. The components never hardcode text.**

| File | Holds |
| --- | --- |
| `content/profile.ts` | Identity, hero, trust row, experience timeline, professional projects, education, decisions, about, contact, footer |
| `content/work.ts` | Selected work — each renders a homepage row and a page at `/work/<slug>` |
| `content/projects.ts` | Curated GitHub catalogue, three per domain |
| `content/knowledge.generated.ts` | Chat knowledge base — generated, not hand-edited |

Populated from `Nikhil_Ghind_Resume.pdf` (served at `/resume`) and
[github.com/nikhil-ghind](https://github.com/nikhil-ghind).

Two conventions worth knowing:

- **Accent emphasis.** In headline fields, wrap a phrase in `<em>` to lift it to
  the accent: `title: "Systems that <em>hold under load</em>."` Emphasis is
  brightness, not hue. One per heading, maximum.
- **Bold in bullets.** Experience bullets support `**text**`, which becomes
  `<strong>` — that's how the résumé's metrics stay emphasised.
- **Empty means hidden.** Any section whose array is empty returns `null`, so
  you can drop a section by emptying its data rather than editing JSX.

## Layout

```
app/
  globals.css        token layer (ported) + signature component classes
  layout.tsx         three self-hosted font families, metadata from profile.ts
  page.tsx           section composition
  sitemap.ts         generated from content (replaces the old static XML)
  work/[slug]/       project page, SSG via generateStaticParams
  api/chat/          chat endpoint (serverless)
components/
  site/
    primitives.tsx        Container, Section, Eyebrow, Heading, Lead, ButtonLink, Chip
    nav.tsx  hero.tsx  trust-row.tsx  footer.tsx  contact.tsx
    experience.tsx        career timeline, cross-linked to what shipped
    professional-projects.tsx   work shipped on the job
    education.tsx  work.tsx  projects.tsx  decisions.tsx  about.tsx
    stack-trajectory.tsx  Background's depth-over-time matrix
    hero-glyph.tsx  portrait.tsx  backdrop.tsx  theme-toggle.tsx
    social-links.tsx  show-more.tsx  back-to-top.tsx  chat.tsx
  work/
    diagram-frame.tsx     shared shell: transport, scrubber, legend
    ring-buffer.tsx  lsm-tree.tsx  bin-packing.tsx  agent-graph.tsx
content/
  profile.ts  work.ts  projects.ts  knowledge.generated.ts
hooks/
  use-active-section.ts   IntersectionObserver for nav active state
lib/
  rate-limit.ts           all chat limits in one module
scripts/
  build-knowledge.mjs     regenerates the chat knowledge base
```

Tailwind exposes the tokens as `rgb(var(--c-x) / <alpha-value>)` colours, so
opacity modifiers work normally: `bg-base`, `bg-panel`, `text-fg`, `text-dim`,
`text-accent`, `border-line/10`. Hairlines are almost always `border-line/10`
— the raw `line` channel is pure white, so it *must* carry an alpha.

Signature classes live in `globals.css` rather than the config, because they
are multi-property: `.bg-grid`, `.mouse-glow`, `.structural-border`,
`.crosshair` (+ `.ch-tl/tr/bl/br`), `.tech-label`, `.eyebrow`, `.metric-card`,
`.status-hint`, `.phase-chip-invest`, `.reveal`.

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # typechecks + prerenders every route
```

`/resume` rewrites to `public/nikhil-ghind-resume.pdf` (see `next.config.js`).

## Chat assistant

A small assistant answers questions about the work, running as a Next.js route
handler on the same Vercel deployment — there is no separate service.

```bash
cp .env.example .env.local     # add a key from https://aistudio.google.com/apikey
npm run build:knowledge        # refresh the knowledge base from GitHub
npm run dev
```

On Vercel, set `GEMINI_API_KEY` in the project's environment variables. Without
a key the endpoint returns 503 and the widget reports that chat is not
configured — the rest of the site is unaffected.

| Piece | Where |
| --- | --- |
| Knowledge base | `content/knowledge.generated.ts` — generated, do not edit |
| Generator | `scripts/build-knowledge.mjs` (`npm run build:knowledge`) |
| Rate limiting | `lib/rate-limit.ts` — all limits in one place |
| Endpoint | `app/api/chat/route.ts` |
| Widget | `components/site/chat.tsx` |

The knowledge base is built from every non-fork GitHub repository plus the
site's own content files, so the assistant knows about all the repos, not just
the curated subset on the page. **Re-run `npm run build:knowledge` after
pushing new repos**, otherwise the assistant will not know about them.

### Limits

`lib/rate-limit.ts` holds three numbers: 8 requests per IP per minute, a
300-request daily ceiling across all callers, and a 12-message / 800-character
cap per request to bound prompt size.

The per-IP counter is in-memory, so it is best-effort — Vercel may run several
instances, and a determined caller can exceed it. It stops casual hammering and
runaway loops, which is what a portfolio actually faces. The daily ceiling is
the real protection for the free tier. If exactness ever matters, swap the two
Maps for Vercel KV or Upstash Redis; the module's exported surface would not
change.

## Still to do

- Add `GEMINI_API_KEY` in Vercel so the assistant works in production.
- Set `profile.siteUrl` to a custom domain if you point one at the site
  (currently the live Vercel URL).
- Add an OG image (`app/opengraph-image.tsx` or a static file).
- The résumé PDF still headlines the NVIDIA internship; the site now leads with
  open-to-roles. Worth reconciling.
- Optional: `mu.ac.in` had no reachable host when links were verified, so the
  Mumbai entry is unlinked. Add an `href` if it comes back.
