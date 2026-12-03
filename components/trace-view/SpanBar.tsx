import { traceView, type Span } from "@/content/content";
import { eventMonth, SERVICE_COLOR, spanDuration, type Placement } from "./model";

const GAP = 8; // px between a label and any bar edge or marker
const HALF = 6; // half a diamond, px
const CHAR = 6.4; // ≈ width of one 10.5px mono glyph

/** right column: the waterfall bar (or a single diamond for one-day wins) with markers and a duration label */
export function SpanBar({
  span,
  placement,
  undatedChildren,
  x,
  width,
  selected,
  critical,
  showDuration,
  onMarkerHover,
  onOpenChild,
}: {
  span: Span;
  placement: Placement;
  /** children without dates, drawn as diamonds on this bar */
  undatedChildren: Span[];
  x: (month: number) => number;
  /** current pixel width of the bars column */
  width: number;
  selected: boolean;
  critical: boolean;
  showDuration: boolean;
  onMarkerHover: (label: string | null) => void;
  onOpenChild: (id: string) => void;
}) {
  const color = SERVICE_COLOR[span.service];
  const px = (pct: number) => (pct / 100) * width;

  /* ---------- one-day win: a gold diamond + "1st place" ---------- */
  if (span.instant) {
    const at = x(placement.start + 0.5);
    return (
      <div className="relative flex-1 overflow-x-clip">
        <span
          aria-hidden="true"
          className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-[2px] border-2 border-card transition-transform group-hover:scale-125"
          style={{
            left: `${at}%`,
            background: color,
            boxShadow: selected ? `0 0 0 2px ${color}` : `0 0 0 3px color-mix(in srgb, ${color} 22%, transparent)`,
          }}
        />
        {span.markerLabel && (
          <span
            aria-hidden="true"
            className="absolute top-1/2 -translate-y-1/2 whitespace-nowrap font-mono text-[10.5px]"
            style={{ left: px(at) + HALF + GAP, color }}
          >
            {span.markerLabel}
          </span>
        )}
      </div>
    );
  }

  /* ---------- bar ---------- */
  const l = x(placement.start);
  const r = Math.max(x(placement.end), l + (8 / Math.max(width, 1)) * 100);

  const events = (span.events ?? [])
    .map((e) => ({ label: e.label, m: eventMonth(e, placement) }))
    .filter((e): e is { label: string; m: number } => e.m !== null);
  const kids = undatedChildren.map((c, i) => ({ span: c, pct: l + ((r - l) * (i + 1)) / (undatedChildren.length + 1) }));
  const markersPx = [...events.map((e) => px(x(e.m))), ...kids.map((k) => px(k.pct))];

  // duration label: inside the bar if it fits clear of markers, else to the right (or left at the edge)
  const duration = showDuration ? spanDuration(span, placement) : null;
  const label = duration && (placement.ongoing ? `${duration} · ${traceView.ongoing}` : duration);
  let labelPos: { left: number; inside: boolean } | null = null;
  if (label && width > 0) {
    const w = label.length * CHAR;
    const L = px(l);
    const R = px(r);
    const clear = (a: number, b: number) => markersPx.every((m) => m + HALF + GAP <= a || m - HALF - GAP >= b);
    if (R - L >= w + 2 * GAP && clear(L + GAP, L + GAP + w)) labelPos = { left: L + GAP, inside: true };
    else if (R - L >= w + 2 * GAP && clear(R - GAP - w, R - GAP)) labelPos = { left: R - GAP - w, inside: true };
    else {
      const after = Math.max(R, ...markersPx.filter((m) => m >= L).map((m) => m + HALF)) + GAP;
      if (after + w <= width - 2) labelPos = { left: after, inside: false };
      else labelPos = { left: Math.min(L, ...markersPx.map((m) => m - HALF)) - GAP - w, inside: false };
    }
  }

  return (
    <div className="relative flex-1 overflow-x-clip">
      <div
        className="absolute top-1/2 h-3 -translate-y-1/2 rounded-[3px] transition-[filter] group-hover:brightness-110"
        style={{
          left: `${l}%`,
          width: `${r - l}%`,
          background: color,
          boxShadow: selected
            ? `0 0 0 2px var(--color-card), 0 0 0 3.5px ${color}`
            : critical
              ? `0 0 0 3px color-mix(in srgb, ${color} 20%, transparent)`
              : undefined,
        }}
      >
        {placement.ongoing && (
          <span aria-hidden="true" className="span-open-edge" style={{ background: `linear-gradient(to right, ${color}, transparent)` }} />
        )}
      </div>

      {/* span events */}
      {events.map((e) => (
        <span
          key={e.label}
          aria-hidden="true"
          onPointerEnter={() => onMarkerHover(e.label)}
          onPointerLeave={() => onMarkerHover(null)}
          className="absolute top-1/2 z-[1] size-2.5 -translate-x-1/2 -translate-y-1/2 rotate-45 border-[1.5px] border-ink bg-card"
          style={{ left: `${x(e.m)}%` }}
        />
      ))}

      {/* children with no dates yet: diamonds on this bar */}
      {kids.map((k) => (
        <span
          key={k.span.id}
          aria-hidden="true"
          onPointerEnter={() => onMarkerHover(k.span.name)}
          onPointerLeave={() => onMarkerHover(null)}
          onClick={(ev) => {
            ev.stopPropagation();
            onOpenChild(k.span.id);
          }}
          className="absolute top-1/2 z-[1] size-2.5 -translate-x-1/2 -translate-y-1/2 rotate-45 cursor-pointer border-[1.5px] border-card transition-transform hover:scale-150"
          style={{ left: `${k.pct}%`, background: `color-mix(in srgb, ${color} 55%, var(--color-ink))` }}
        />
      ))}

      {label && labelPos && (
        <span
          aria-hidden="true"
          className={`absolute top-1/2 -translate-y-1/2 whitespace-nowrap font-mono text-[10.5px] tabular-nums ${
            labelPos.inside ? "text-paper" : "text-muted"
          }`}
          style={{ left: labelPos.left }}
        >
          {label}
        </span>
      )}
    </div>
  );
}
