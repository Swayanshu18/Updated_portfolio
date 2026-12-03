# Follow the request — Swayanshu Rout's portfolio

One request (`POST /swayanshu`) travels through a live system. Each section is a hop
(Client → Gateway → Auth → Agent → Tools → Data → Response), the scroll position is a
latency timestamp, and the page ends with `200 OK`.

Next.js (App Router, static export) · TypeScript · Tailwind CSS v4 · Framer Motion · SVG.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in ./out
npm start          # serves ./out locally
npm run typecheck
```

Node 20.19+ is recommended (Node 22 LTS ideal). Tailwind is pinned to **4.3.3** because
4.3.4+ needs Node ≥ 20.19; once you upgrade Node you can bump it:
`npm i -D tailwindcss@latest @tailwindcss/postcss@latest`.

## Edit content

Everything you would want to change lives in **`content/content.ts`**:

| What | Where in `content.ts` |
| --- | --- |
| Name, tagline (`*word*` = italics), SEO, contact links | `site` |
| Trace hops and their latency stamps | `trace.spans` |
| Hero intro and request headers | `hero` |
| Experience / education | `experience`, `education` |
| Projects A–F (copy, stats, stack, links) | `projects` |
| Diagram for each project | `flowMcp`, `flowNl2sql`, `flowPrSec`, `flowMaintenance`, `flowCrop`, `flowLearning` |
| Research papers + ChemVR diagram | `research`, `flowChemVr` |
| Achievements, skills stack | `achievements`, `stack` |

**Placeholders** — any link that starts with `[` renders as "link coming soon":
`[SPARKVR_LINK]`, `[AVATAR]`.
Also set `site.url` to your real domain (used for Open Graph and the sitemap).

## How a diagram works (`<SystemFlow>`)

`components/system-flow/SystemFlow.tsx` renders any `FlowConfig`
(schema in `components/system-flow/types.ts`):

```ts
{
  id, title, ariaLabel,
  size: { w, h }, sizeMobile: { w, h },          // SVG viewBoxes
  nodes: [{ id, label, sub, subMobile?, kind, logo?, at: {x,y}, atMobile?: {x,y} }],
  edges: [{ id, from, to, via?: [{x,y}], viaMobile?: [{x,y}] }],   // elbows optional
  sequences: {
    name: [{
      hops: [{ edge, kind?: "request" | "response" | "error", reverse? }],  // parallel packets
      log?: ["[auth] token validated", "! red line", "~ green line"],
      ms?, highlight?, pass?, fail?, status?, hold?, cue?,
    }],
  },
  defaultSequence,
  interaction?: { kind: "trigger", ... } | { kind: "chips", ... },
}
```

- `kind` picks the icon and its colour (AI orange, data green, security indigo).
  Set `logo: "/logos/redis.svg"` (a file in `public/`) to use a real logo instead.
- `cue` lets a project's extra visual react to the animation (see `components/toys/toys.tsx`,
  e.g. the leaf's bounding boxes appear on the `"boxes"` cue).
- Animations pause off-screen, every diagram has a pause button, and with
  "reduce motion" on they wait for a Play button.

To add a project: write a `FlowConfig`, add an entry to `projects` with `flow: yourFlow`. Done.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel: **Add New → Project**, import the repo. The framework is detected as Next.js;
   keep the defaults (build `next build`, output handled automatically for `output: "export"`).
3. Deploy, then put the production URL in `site.url` and redeploy.

Any static host works too: upload the `out/` folder.
