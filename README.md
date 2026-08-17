# nikhilghind portfolio — v2

A rebuild of the portfolio on a new visual system, adapted from
[danilorojas.design](https://www.danilorojas.design/)
(source: [`mdanilorojas/dr-cv`](https://github.com/mdanilorojas/dr-cv)).

The reference site is a hand-rolled TypeScript static-site generator. This repo
keeps **Next.js 14 + Tailwind** and ports the *design system* rather than the
build pipeline — the token set in `app/globals.css` is a direct port of
`design-system/tokens-web.css` from that repo.

## The theme in one paragraph

Warm cream "paper" ground (`#F6F1E7`), near-black ink, and a single terracotta
accent (`#D9663F`) used strictly as punctuation — never as a gradient, glow, or
fill. Three typefaces do the work: **Inter** for UI and headings, **JetBrains
Mono** for eyebrows / metrics / terminal surfaces, **Source Serif 4** for
long-form essay copy. The signature motifs are the `// LABEL` mono eyebrow, a
hard-numbers proof strip, and named story beats instead of prose blocks.

Single light mode by design — the source token set has no dark variant, so the
old `next-themes` toggle was removed.

## Filling in content

**All copy lives in two files. The components never hardcode text.**

| File | Holds |
| --- | --- |
| `content/profile.ts` | Identity, hero, trust row, proof metrics, notes, method timeline, about, contact, footer |
| `content/work.ts` | Case studies — one entry renders both the homepage row and `/work/<slug>` |

Both are seeded with `TODO —` placeholders describing what belongs in each
field. Replace the placeholders; nothing else needs touching.

Two conventions worth knowing:

- **Accent emphasis.** In headline fields, wrap a phrase in `<em>` to render it
  in terracotta: `title: "Systems that <em>hold under load</em>."` One per
  heading, maximum.
- **Empty means hidden.** Any section whose array is empty returns `null`, so
  you can drop a section by emptying its data rather than editing JSX.

## Layout

```
app/
  globals.css        token layer (ported) + eyebrow/caret component classes
  layout.tsx         three self-hosted font families, metadata from profile.ts
  page.tsx           section composition
  sitemap.ts         generated from content (replaces the old static XML)
  work/[slug]/       case-study route, SSG via generateStaticParams
components/
  site/
    primitives.tsx   Container, Section, Eyebrow, Heading, Lead, ButtonLink, Chip, MetaBlock
    nav.tsx  hero.tsx  proof.tsx  notes.tsx  work.tsx  method.tsx
    about.tsx  contact.tsx  footer.tsx
  ui/                shadcn primitives (kept; bridged to the warm palette)
content/
  profile.ts  work.ts
hooks/
  use-active-section.ts   IntersectionObserver for nav active state
```

Tailwind exposes the tokens as utilities — `bg-surface-paper`, `text-ink-70`,
`tracking-code`, `py-section`, `shadow-artifact`, `max-w-narrow`. Note the
surface group is named `surface`, not `bg` (so it reads `bg-surface-alt`).

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # typechecks + prerenders every route
```

`/resume` rewrites to `public/resume.pdf` (see `next.config.js`).

## Still to do

- Fill in `content/profile.ts` and `content/work.ts` from the résumé
- Set `profile.siteUrl` to the real domain
- Drop case-study screenshots into `public/` and set `image:` on each entry
- Add an OG image (`app/opengraph-image.tsx` or a static file)
