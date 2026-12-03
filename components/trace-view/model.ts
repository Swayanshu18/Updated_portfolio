import { spans, type Span, type SpanEvent, type SpanService } from "@/content/content";

/* ---------------- layout constants + service colours ---------------- */

export const ROW_H = 40;
export const TREE_W = 288;

/** legend order; only services that actually have spans are shown */
export const SERVICE_ORDER: SpanService[] = (["education", "industry", "research", "projects", "competitions"] as const).filter((s) =>
  spans.some((sp) => sp.service === s),
);

export const SERVICE_COLOR: Record<SpanService, string> = {
  education: "var(--color-muted)",
  industry: "var(--color-req)",
  research: "var(--color-sec)",
  projects: "var(--color-res)",
  competitions: "var(--color-amber)",
};

/* ---------------- time: everything is measured in months ---------------- */

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2024-05" → month index (year * 12 + month); anything else ("[DATE]") → null */
export function monthIdx(d?: string | null): number | null {
  const m = d ? /^(\d{4})-(\d{2})$/.exec(d) : null;
  return m ? Number(m[1]) * 12 + Number(m[2]) - 1 : null;
}

/** today as a fractional month index */
export function monthsNow(date = new Date()): number {
  const days = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  return date.getFullYear() * 12 + date.getMonth() + (date.getDate() - 1) / days;
}

export const fmtMonth = (i: number) => `${MONTHS[Math.floor(i) % 12]} ${Math.floor(Math.floor(i) / 12)}`;

export function fmtDuration(months: number) {
  const m = Math.max(1, Math.round(months));
  const y = Math.floor(m / 12);
  const r = m % 12;
  return y ? (r ? `${y}y ${r}mo` : `${y}y`) : `${r}mo`;
}

export interface Placement {
  start: number;
  /** exclusive: a span ending "2024-07" ends at the start of Aug 2024 */
  end: number;
  ongoing: boolean;
}

export function place(s: Span, now: number): Placement | null {
  const start = monthIdx(s.start);
  if (start === null) return null;
  if (s.end === null) return { start, end: Math.max(now, start + 0.5), ongoing: true };
  const end = monthIdx(s.end);
  return end === null ? null : { start, end: end + 1, ongoing: false };
}

/** "May 2024 – Jul 2024", "Jan 2026 – present", "Dec 2024"; null when the dates are not known yet */
export function spanDates(s: Span, labels: { present: string }) {
  const st = monthIdx(s.start);
  if (st === null) return null;
  if (s.end === null) return `${fmtMonth(st)} – ${labels.present}`;
  const en = monthIdx(s.end);
  if (en === null) return null;
  return en === st ? fmtMonth(st) : `${fmtMonth(st)} – ${fmtMonth(en)}`;
}

/** a span is drawn on the waterfall only once its dates are known */
export const isDated = (s: Span) => monthIdx(s.start) !== null && (s.end === null || monthIdx(s.end) !== null);

/** where an event sits on the axis (mid-month); "end" = the span's last month */
export function eventMonth(e: SpanEvent, p: Placement | null): number | null {
  if (e.date === "end") return p ? p.end - 0.5 : null;
  const m = monthIdx(e.date);
  return m === null ? null : m + 0.5;
}

/** an explicit `duration` attribute wins over the computed one */
export function spanDuration(s: Span, p: Placement | null) {
  return s.attributes.duration ?? (p ? fmtDuration(p.end - p.start) : null);
}

export const isPending = (text: string) => text.startsWith("[");

/** key=value pairs for the hover tooltip (always the full org name) */
export function tooltipAttrs(s: Span): [string, string][] {
  const out: [string, string][] = [["org", s.org]];
  out.push(...Object.entries(s.attributes).filter(([k]) => k !== "org"));
  const stack = s.stack.filter((t) => !isPending(t));
  if (!s.attributes.stack && stack.length) out.push(["stack", stack.join(",")]);
  return out;
}

/* ---------------- tree ---------------- */

export interface Row {
  span: Span;
  depth: number;
  hasChildren: boolean;
  posinset: number;
  setsize: number;
}

const kids = new Map<string | undefined, Span[]>();
for (const s of spans) kids.set(s.parentId, [...(kids.get(s.parentId) ?? []), s]);

export const childrenOf = (id?: string) => kids.get(id) ?? [];
export const spanById = new Map(spans.map((s) => [s.id, s]));

export const initialCollapsed = () => new Set(spans.filter((s) => s.collapsed).map((s) => s.id));

/** depth-first rows of dated spans, skipping collapsed subtrees and filtered-out services */
export function flatten(collapsed: Set<string>, hidden: Set<SpanService>): Row[] {
  const rows: Row[] = [];
  const walk = (parent: string | undefined, depth: number) => {
    const list = childrenOf(parent).filter(isDated);
    list.forEach((span, i) => {
      const hasChildren = childrenOf(span.id).some(isDated);
      if (!hidden.has(span.service)) rows.push({ span, depth, hasChildren, posinset: i + 1, setsize: list.length });
      if (hasChildren && !collapsed.has(span.id)) walk(span.id, depth + 1);
    });
  };
  walk(undefined, 0);
  return rows;
}
