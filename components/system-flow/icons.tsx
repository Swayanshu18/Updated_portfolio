import type { NodeKind } from "./types";

/** 24×24 line glyphs, stroke = currentColor (drawn for this site) */
const glyphs: Record<NodeKind, React.ReactNode> = {
  client: (
    <>
      <rect x="3.5" y="4" width="17" height="11.5" rx="2" />
      <path d="M1.75 19.25h20.5" />
      <path d="M9.5 19.25l.6-3.75h3.8l.6 3.75" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="3.75" />
      <path d="M4.75 20.25c.9-3.9 3.7-6 7.25-6s6.35 2.1 7.25 6" />
    </>
  ),
  service: (
    <>
      <rect x="3.25" y="3.5" width="17.5" height="7" rx="2" />
      <rect x="3.25" y="13.5" width="17.5" height="7" rx="2" />
      <circle cx="7.25" cy="7" r=".9" fill="currentColor" stroke="none" />
      <circle cx="7.25" cy="17" r=".9" fill="currentColor" stroke="none" />
      <path d="M11 7h5.5M11 17h5.5" />
    </>
  ),
  auth: (
    <>
      <path d="M12 2.75 19.25 5.6v5.6c0 4.6-3 8.4-7.25 9.9-4.25-1.5-7.25-5.3-7.25-9.9V5.6Z" />
      <circle cx="12" cy="10.25" r="2" />
      <path d="M12 12.25v3.5" />
    </>
  ),
  cache: <path d="M13.5 2.75 5.25 13.25h6l-1 8 8.5-10.75h-6.1Z" />,
  db: (
    <>
      <ellipse cx="12" cy="5.5" rx="7.5" ry="2.75" />
      <path d="M4.5 5.5v13c0 1.5 3.4 2.75 7.5 2.75s7.5-1.25 7.5-2.75v-13" />
      <path d="M4.5 12c0 1.5 3.4 2.75 7.5 2.75s7.5-1.25 7.5-2.75" />
    </>
  ),
  llm: (
    <>
      <path d="M10.5 3.25c.75 4.4 2.85 6.5 7.25 7.25-4.4.75-6.5 2.85-7.25 7.25-.75-4.4-2.85-6.5-7.25-7.25 4.4-.75 6.5-2.85 7.25-7.25Z" />
      <path d="M18.25 15.25c.3 1.7.95 2.35 2.5 2.6-1.55.3-2.2.95-2.5 2.65-.3-1.7-.95-2.35-2.5-2.65 1.55-.25 2.2-.9 2.5-2.6Z" />
    </>
  ),
  queue: (
    <>
      <rect x="2.5" y="7" width="5" height="10" rx="1.25" />
      <rect x="9.5" y="7" width="5" height="10" rx="1.25" />
      <rect x="16.5" y="7" width="5" height="10" rx="1.25" />
    </>
  ),
  tool: (
    <path d="M14.75 3.25a5 5 0 0 0-4.55 7L3.5 16.95l3.55 3.55 6.7-6.7a5 5 0 0 0 7-4.55l-3.05 3.05-3.1-.85-.85-3.1 3.05-3.05a5 5 0 0 0-1.5-.05Z" />
  ),
  external: (
    <>
      <circle cx="12" cy="12" r="8.75" />
      <path d="M3.25 12h17.5" />
      <path d="M12 3.25c2.5 2.4 3.75 5.3 3.75 8.75S14.5 18.35 12 20.75C9.5 18.35 8.25 15.45 8.25 12S9.5 5.65 12 3.25Z" />
    </>
  ),
  agent: (
    <>
      <circle cx="12" cy="12" r="3" />
      <circle cx="5" cy="5" r="1.9" />
      <circle cx="19" cy="5" r="1.9" />
      <circle cx="12" cy="20.25" r="1.9" />
      <path d="M6.4 6.4 9.9 9.9M17.6 6.4l-3.5 3.5M12 15v3.35" />
    </>
  ),
  validator: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="3.5" />
      <path d="m8 12.25 2.75 2.75L16.25 9" />
    </>
  ),
  model: (
    <>
      <rect x="6" y="6" width="12" height="12" rx="2.25" />
      <rect x="9.5" y="9.5" width="5" height="5" rx="1" />
      <path d="M9 2.75V6M15 2.75V6M9 18v3.25M15 18v3.25M2.75 9H6M2.75 15H6M18 9h3.25M18 15h3.25" />
    </>
  ),
  sensor: (
    <>
      <circle cx="12" cy="13" r="1.75" fill="currentColor" stroke="none" />
      <path d="M8.6 9.6a4.8 4.8 0 0 0 0 6.8M15.4 9.6a4.8 4.8 0 0 1 0 6.8" />
      <path d="M5.7 6.7a8.9 8.9 0 0 0 0 12.6M18.3 6.7a8.9 8.9 0 0 1 0 12.6" />
    </>
  ),
  vr: (
    <>
      <path d="M3 8.25h18a.75.75 0 0 1 .75.75v6.25a2 2 0 0 1-2 2h-4.1L12 14l-3.65 3.25h-4.1a2 2 0 0 1-2-2V9A.75.75 0 0 1 3 8.25Z" />
      <path d="M7 8.25 8.5 5h7L17 8.25" />
    </>
  ),
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6.25" />
      <path d="m15.25 15.25 5.5 5.5" />
    </>
  ),
  doc: (
    <>
      <path d="M6 2.75h8l4.5 4.5v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3.75a1 1 0 0 1 1-1Z" />
      <path d="M14 2.75v4.5h4.5M8.5 12.5h7M8.5 16.25h5" />
    </>
  ),
  git: (
    <>
      <circle cx="6.5" cy="5.5" r="2.25" />
      <circle cx="6.5" cy="18.5" r="2.25" />
      <circle cx="17.5" cy="18.5" r="2.25" />
      <path d="M6.5 7.75v8.5M17.5 16.25V11a3.5 3.5 0 0 0-3.5-3.5h-3.5" />
      <path d="m12.25 5.25-2.25 2.25 2.25 2.25" />
    </>
  ),
  alert: (
    <>
      <path d="M10.4 3.9a1.85 1.85 0 0 1 3.2 0l7.6 13.35a1.85 1.85 0 0 1-1.6 2.75H4.4a1.85 1.85 0 0 1-1.6-2.75Z" />
      <path d="M12 9v4.5" />
      <circle cx="12" cy="16.6" r=".9" fill="currentColor" stroke="none" />
    </>
  ),
  image: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2.5" />
      <circle cx="8.75" cy="9.5" r="1.75" />
      <path d="m3.5 17.5 5-4.75 3.5 3.25 3.5-3.75L20.5 17" />
    </>
  ),
  chart: (
    <>
      <path d="M3.5 3.5v17h17" />
      <path d="m7 15 3.75-4.25 3 2.75L19.5 7" />
    </>
  ),
  mic: (
    <>
      <rect x="9" y="2.75" width="6" height="11" rx="3" />
      <path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5v3.75M8.75 21.25h6.5" />
    </>
  ),
  gear: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2.75v2.5M12 18.75v2.5M2.75 12h2.5M18.75 12h2.5M5.45 5.45l1.8 1.8M16.75 16.75l1.8 1.8M5.45 18.55l1.8-1.8M16.75 7.25l1.8-1.8" />
      <circle cx="12" cy="12" r="6.25" />
    </>
  ),
};

/** colour family per kind: AI = signal orange, data = green, security = indigo, rest = ink */
export function kindTone(kind: NodeKind): string {
  switch (kind) {
    case "llm":
    case "model":
    case "agent":
      return "var(--color-req)";
    case "db":
    case "cache":
    case "queue":
    case "doc":
    case "chart":
      return "var(--color-res)";
    case "auth":
    case "validator":
    case "alert":
      return "var(--color-sec)";
    default:
      return "var(--color-ink)";
  }
}

/**
 * Icon tile: a tinted rounded square with the glyph centred.
 * `logo` (an SVG/PNG path under /public) replaces the glyph when given.
 */
export function NodeTile({
  kind,
  x,
  y,
  size = 30,
  color,
  logo,
}: {
  kind: NodeKind;
  x: number;
  y: number;
  size?: number;
  color?: string;
  logo?: string;
}) {
  const tone = color ?? kindTone(kind);
  const glyph = size * 0.6;
  const offset = (size - glyph) / 2;
  return (
    <g transform={`translate(${x} ${y})`} aria-hidden="true">
      <rect
        width={size}
        height={size}
        rx={size * 0.26}
        strokeWidth={1}
        style={{
          fill: `color-mix(in srgb, ${tone} 11%, var(--color-card))`,
          stroke: `color-mix(in srgb, ${tone} 28%, transparent)`,
          transition: "fill 300ms, stroke 300ms",
        }}
      />
      {logo ? (
        <image href={logo} x={offset} y={offset} width={glyph} height={glyph} preserveAspectRatio="xMidYMid meet" />
      ) : (
        <g
          transform={`translate(${offset} ${offset}) scale(${glyph / 24})`}
          fill="none"
          strokeWidth={1.6}
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ stroke: tone, color: tone, transition: "stroke 300ms" }}
        >
          {glyphs[kind]}
        </g>
      )}
    </g>
  );
}
