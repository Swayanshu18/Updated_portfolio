"use client";

import { AnimatePresence, useInView } from "framer-motion";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { criticalPath, spans, traceView, type SpanService } from "@/content/content";
import {
  childrenOf,
  eventMonth,
  flatten,
  fmtMonth,
  initialCollapsed,
  isDated,
  monthsNow,
  place,
  ROW_H,
  SERVICE_COLOR,
  SERVICE_ORDER,
  spanById,
  spanDates,
  spanDuration,
  tooltipAttrs,
  TREE_W,
  type Placement,
} from "./model";
import { SpanRow } from "./SpanRow";
import { SpanBar } from "./SpanBar";
import { SpanDetails } from "./SpanDetails";

const critical = new Set(criticalPath);

/** The career as one distributed trace: span tree on the left, waterfall on the right. */
export function TraceView({ initialNow }: { initialNow: number }) {
  // "now" is baked in at build time, then refreshed in the browser
  const [now, setNow] = useState(initialNow);
  useEffect(() => setNow(monthsNow()), []);

  const [collapsed, setCollapsed] = useState<Set<string>>(initialCollapsed);
  const [hidden, setHidden] = useState<Set<SpanService>>(() => new Set());
  const [hover, setHover] = useState<{ id: string; event: string | null } | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [focusId, setFocusId] = useState(spans[0].id);

  const rootRef = useRef<HTMLDivElement>(null);
  const axisRef = useRef<HTMLDivElement>(null);
  // pixel width of the bars column, used to place duration labels clear of markers
  const [barsW, setBarsW] = useState(0);
  useEffect(() => {
    const el = axisRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setBarsW(el.clientWidth));
    ro.observe(el);
    setBarsW(el.clientWidth);
    return () => ro.disconnect();
  }, []);
  const rowRefs = useRef(new Map<string, HTMLDivElement>());
  const inView = useInView(rootRef, { amount: 0.05 });

  const placements = useMemo(() => new Map(spans.map((s) => [s.id, place(s, now)])), [now]);

  // axis domain: one month before the first span → max(now, last end), plus a little air on the right
  const domain = useMemo(() => {
    const all = [...placements.values()].filter((p): p is Placement => !!p);
    const start = Math.min(...all.map((p) => p.start)) - 1;
    const end = Math.max(now, ...all.map((p) => p.end)) + 1.2;
    return { start, end };
  }, [placements, now]);
  const x = useCallback((m: number) => ((m - domain.start) / (domain.end - domain.start)) * 100, [domain]);

  const ticks = useMemo(() => {
    const out: { m: number; year: boolean }[] = [];
    for (let m = Math.ceil(domain.start / 3) * 3; m <= domain.end; m += 3) out.push({ m, year: m % 12 === 0 });
    return out;
  }, [domain]);

  const rows = useMemo(() => flatten(collapsed, hidden), [collapsed, hidden]);
  const rowIndex = useMemo(() => new Map(rows.map((r, i) => [r.span.id, i])), [rows]);

  // keep the roving focus on a row that still exists
  useEffect(() => {
    if (rows.length && !rowIndex.has(focusId)) setFocusId(rows[0].span.id);
  }, [rows, rowIndex, focusId]);

  const toggle = (id: string) =>
    setCollapsed((c) => {
      const n = new Set(c);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });

  const toggleService = (s: SpanService) =>
    setHidden((h) => {
      const n = new Set(h);
      if (n.has(s)) n.delete(s);
      else n.add(s);
      return n;
    });

  const focusRow = (id: string) => {
    setFocusId(id);
    rowRefs.current.get(id)?.focus();
  };

  const open = (id: string) => {
    setHover(null);
    setSelected(id);
    if (rowIndex.has(id)) setFocusId(id);
  };

  // back to the row (or, for a span drawn as a diamond, its nearest visible ancestor)
  const close = useCallback(() => {
    let id: string | undefined = selected ?? undefined;
    setSelected(null);
    while (id && !rowRefs.current.has(id)) id = spanById.get(id)?.parentId;
    if (id) requestAnimationFrame(() => rowRefs.current.get(id!)?.focus());
  }, [selected]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const i = rowIndex.get(focusId);
    if (i === undefined) return;
    const row = rows[i];
    const id = row.span.id;
    switch (e.key) {
      case "ArrowDown":
        if (i < rows.length - 1) focusRow(rows[i + 1].span.id);
        break;
      case "ArrowUp":
        if (i > 0) focusRow(rows[i - 1].span.id);
        break;
      case "Home":
        focusRow(rows[0].span.id);
        break;
      case "End":
        focusRow(rows[rows.length - 1].span.id);
        break;
      case "ArrowRight":
        if (row.hasChildren && collapsed.has(id)) toggle(id);
        else if (rows[i + 1]?.span.parentId === id) focusRow(rows[i + 1].span.id);
        break;
      case "ArrowLeft":
        if (row.hasChildren && !collapsed.has(id)) toggle(id);
        else if (row.span.parentId && rowIndex.has(row.span.parentId)) focusRow(row.span.parentId);
        break;
      case "Enter":
      case " ":
        open(id);
        break;
      default:
        return;
    }
    e.preventDefault();
  };

  // critical path connectors: elbow from each span to the next one on the path
  const criticalPathD = useMemo(() => {
    const pts = criticalPath
      .map((id) => ({ id, i: rowIndex.get(id), p: placements.get(id) }))
      .filter((c): c is { id: string; i: number; p: Placement } => c.i !== undefined && !!c.p);
    let d = "";
    for (let k = 1; k < pts.length; k++) {
      const a = pts[k - 1];
      const b = pts[k];
      const ya = a.i * ROW_H + ROW_H / 2 + 7;
      const yb = b.i * ROW_H + ROW_H / 2 - 7;
      const isChild = spanById.get(b.id)?.parentId === a.id;
      const xa = isChild ? x(b.p.start) : x(a.p.end);
      const xb = x(b.p.start);
      d += `M${xa} ${isChild ? ya : a.i * ROW_H + ROW_H / 2}H${xb}V${yb}`;
    }
    return d;
  }, [rowIndex, placements, x]);

  const header = traceView.header.map((f) => ({ ...f, value: f.value.replace("{count}", String(spans.length)) }));

  /* ---------- tooltip ---------- */
  const tip = (() => {
    if (!hover) return null;
    const i = rowIndex.get(hover.id);
    const span = spanById.get(hover.id);
    if (i === undefined || !span) return null;
    const p = placements.get(span.id) ?? null;
    const anchor = p ? x(p.start) : 0;
    const below = i < rows.length - 4;
    const style: React.CSSProperties = {
      ...(anchor > 55 ? { right: `${Math.max(0, 100 - (p ? x(p.end) : anchor + 30))}%` } : { left: `${anchor}%` }),
      ...(below ? { top: (i + 1) * ROW_H - 2 } : { bottom: (rows.length - i) * ROW_H - 2 }),
    };
    return { span, p, style };
  })();

  return (
    <>
      <div ref={rootRef} className="card overflow-hidden" data-paused={inView ? undefined : ""}>
        {/* trace header */}
        <div className="border-b border-line px-5 py-3 font-mono text-[11px] leading-relaxed">
          <p className="flex flex-wrap gap-x-2">
            {header.map((f, k) => (
              <span key={f.key} className="whitespace-nowrap">
                {k > 0 && <span className="mr-2 text-line-strong">·</span>}
                <span className="text-muted">{f.key}:</span>{" "}
                <span className={f.key === "status" ? "text-res" : "text-ink"}>{f.value}</span>
              </span>
            ))}
          </p>
          <p className="text-muted">{traceView.errorsLine}</p>
        </div>

        {/* legend: click to filter by service */}
        <div className="flex flex-wrap items-center gap-2 border-b border-line px-5 py-2.5" role="group" aria-label={traceView.legendLabel}>
          {SERVICE_ORDER.map((s) => {
            const on = !hidden.has(s);
            return (
              <button
                key={s}
                type="button"
                aria-pressed={on}
                onClick={() => toggleService(s)}
                className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                  on ? "border-line-strong text-ink hover:bg-paper-2" : "border-dashed border-line-strong text-muted/70 line-through"
                }`}
              >
                <span className="size-2 rounded-full" style={{ background: on ? SERVICE_COLOR[s] : "transparent", boxShadow: `inset 0 0 0 1.5px ${SERVICE_COLOR[s]}` }} />
                {traceView.services[s]}
              </button>
            );
          })}
          <span className="ml-auto flex items-center gap-2 font-mono text-[11px] text-muted">
            <svg aria-hidden="true" width="22" height="8">
              <path d="M1 4H21" stroke="var(--color-req)" strokeOpacity="0.6" strokeDasharray="3 3" strokeWidth="1.5" />
            </svg>
            {traceView.criticalPathLabel}
          </span>
        </div>

        <div className="overflow-x-auto">
          <div className="min-w-[760px]">
            {/* time axis */}
            <div className="flex h-8 border-b border-line">
              <div className="label-mono flex shrink-0 items-center border-r border-line px-4" style={{ width: TREE_W }}>
                {traceView.treeColumn}
              </div>
              <div ref={axisRef} className="relative flex-1" aria-hidden="true">
                {ticks.map((t) => (
                  <span
                    key={t.m}
                    className={`absolute bottom-0 w-px ${t.year ? "h-2.5 bg-line-strong" : "h-1.5 bg-line"}`}
                    style={{ left: `${x(t.m)}%` }}
                  />
                ))}
                {ticks
                  .filter((t) => t.year && x(t.m) < 94)
                  .map((t) => (
                    <span key={t.m} className="absolute top-1.5 pl-1.5 font-mono text-[10.5px] text-muted" style={{ left: `${x(t.m)}%` }}>
                      {t.m / 12}
                    </span>
                  ))}
                <span
                  className="absolute top-1.5 -translate-x-full pr-1.5 font-mono text-[10.5px] text-req"
                  style={{ left: `${x(now)}%` }}
                >
                  {traceView.nowLabel}
                </span>
              </div>
            </div>

            {/* rows + overlays */}
            <div className="relative">
              {/* behind the bars: grid lines, "now", critical path */}
              <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0" style={{ left: TREE_W }}>
                {ticks.map((t) => (
                  <span
                    key={t.m}
                    className={`absolute inset-y-0 w-px ${t.year ? "bg-line" : "bg-line/45"}`}
                    style={{ left: `${x(t.m)}%` }}
                  />
                ))}
                <span className="absolute inset-y-0 border-l border-dashed border-req/70" style={{ left: `${x(now)}%` }} />
                <svg className="absolute inset-0 size-full" viewBox={`0 0 100 ${rows.length * ROW_H}`} preserveAspectRatio="none">
                  <path
                    d={criticalPathD}
                    fill="none"
                    stroke="var(--color-req)"
                    strokeOpacity="0.5"
                    strokeWidth="1.5"
                    strokeDasharray="3 3"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
              </div>

              <div role="tree" aria-label={traceView.treeLabel} onKeyDown={onKeyDown} className="relative">
                {rows.map((row) => {
                  const { span } = row;
                  const p = placements.get(span.id)!;
                  const dates = spanDates(span, traceView);
                  const dur = spanDuration(span, p);
                  return (
                    <div
                      key={span.id}
                      ref={(el) => {
                        if (el) rowRefs.current.set(span.id, el);
                        else rowRefs.current.delete(span.id);
                      }}
                      role="treeitem"
                      aria-level={row.depth + 1}
                      aria-posinset={row.posinset}
                      aria-setsize={row.setsize}
                      aria-expanded={row.hasChildren ? !collapsed.has(span.id) : undefined}
                      aria-selected={selected === span.id}
                      aria-label={`${span.name}, ${span.org}. ${traceView.services[span.service]}.${dates ? ` ${dates}` : ""}${dur && !span.instant ? `, ${dur}` : ""}.`}
                      tabIndex={focusId === span.id ? 0 : -1}
                      onClick={() => open(span.id)}
                      onFocus={() => setFocusId(span.id)}
                      onPointerEnter={() => setHover({ id: span.id, event: null })}
                      onPointerLeave={() => setHover(null)}
                      className="group flex cursor-pointer border-b border-line/60 outline-none transition-colors last:border-b-0 hover:bg-paper-2/60 focus-visible:bg-paper-2 focus-visible:shadow-[inset_2px_0_0_var(--color-req)] aria-selected:bg-req/[0.06]"
                      style={{ height: ROW_H }}
                    >
                      <SpanRow
                        row={row}
                        collapsed={collapsed.has(span.id)}
                        critical={critical.has(span.id)}
                        onToggle={() => toggle(span.id)}
                      />
                      <SpanBar
                        span={span}
                        placement={p}
                        undatedChildren={span.childEvents ? childrenOf(span.id).filter((c) => !isDated(c)) : []}
                        x={x}
                        width={barsW}
                        selected={selected === span.id}
                        critical={critical.has(span.id)}
                        showDuration={row.depth <= 1}
                        onMarkerHover={(event) => setHover({ id: span.id, event })}
                        onOpenChild={open}
                      />
                    </div>
                  );
                })}
              </div>

              {/* above the bars: hover tooltip */}
              <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 z-10" style={{ left: TREE_W }}>
                {tip && (
                  <div
                    className="absolute w-max max-w-[24rem] rounded-lg border border-line-strong bg-card px-3 py-2 font-mono text-[11px] leading-relaxed shadow-[0_12px_30px_-18px_rgba(28,26,23,0.5)]"
                    style={tip.style}
                  >
                    {hover?.event ? (
                      <p>
                        <span className="mr-1.5 inline-block size-2 rotate-45 border-[1.5px] border-ink" />
                        {hover.event}
                        {(() => {
                          const ev = tip.span.events?.find((e) => e.label === hover.event);
                          const m = ev ? eventMonth(ev, tip.p) : null;
                          return m !== null ? <span className="text-muted"> · {fmtMonth(m)}</span> : null;
                        })()}
                      </p>
                    ) : (
                      <>
                        <p className="font-sans text-[12.5px] font-medium">{tip.span.name}</p>
                        <p className="mb-1 text-muted">
                          {[spanDates(tip.span, traceView), tip.span.instant ? null : spanDuration(tip.span, tip.p)].filter(Boolean).join(" · ")}
                        </p>
                        <p className="flex flex-wrap gap-x-3">
                          {tooltipAttrs(tip.span).map(([k, v]) => (
                            <span key={k}>
                              <span className="text-muted">{k}=</span>
                              <span style={{ color: SERVICE_COLOR[tip.span.service] }}>{v}</span>
                            </span>
                          ))}
                        </p>
                      </>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <p className="border-t border-line px-5 py-2.5 font-mono text-[10.5px] text-muted">{traceView.hint}</p>
      </div>

      <AnimatePresence>
        {selected && spanById.get(selected) && (
          <SpanDetails
            key="details"
            span={spanById.get(selected)!}
            now={now}
            onClose={close}
            onSelect={(id) => {
              const s = spanById.get(id);
              // reveal it in the tree if it was collapsed or filtered out
              setCollapsed((c) => {
                const n = new Set(c);
                for (let p = s?.parentId; p; p = spanById.get(p)?.parentId) n.delete(p);
                return n;
              });
              if (s) setHidden((h) => (h.has(s.service) ? new Set([...h].filter((v) => v !== s.service)) : h));
              open(id);
            }}
          />
        )}
      </AnimatePresence>
    </>
  );
}
