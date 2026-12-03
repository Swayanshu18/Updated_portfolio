"use client";

import { motion } from "framer-motion";
import { useEffect, useId, useRef, useState } from "react";
import { systemFlows, traceView, type Span } from "@/content/content";
import { SystemFlow } from "@/components/system-flow/SystemFlow";
import { Chip, SmartLink } from "@/components/ui";
import { childrenOf, eventMonth, fmtMonth, isPending, place, SERVICE_COLOR, spanById, spanDates, spanDuration } from "./model";

const SHEET_QUERY = "(max-width: 1023px)";

function Label({ children }: { children: React.ReactNode }) {
  return <h4 className="label-mono mb-3">{children}</h4>;
}

/** "Span details": slides in from the right (desktop) or up from the bottom (tablet / phone). */
export function SpanDetails({
  span,
  now,
  onClose,
  onSelect,
}: {
  span: Span;
  now: number;
  onClose: () => void;
  onSelect: (id: string) => void;
}) {
  // only ever rendered after a click, so reading matchMedia up front is safe
  const [sheet, setSheet] = useState(() => window.matchMedia(SHEET_QUERY).matches);
  useEffect(() => {
    const mql = window.matchMedia(SHEET_QUERY);
    const update = () => setSheet(mql.matches);
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, []);

  const headingId = useId();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
    scrollRef.current?.scrollTo({ top: 0 });
  }, [span.id]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const d = traceView.details;
  const color = SERVICE_COLOR[span.service];
  const placement = place(span, now);
  const duration = spanDuration(span, placement);
  const parent = span.parentId ? spanById.get(span.parentId) : undefined;
  const kids = childrenOf(span.id);
  const flow = span.systemFlowId ? systemFlows[span.systemFlowId] : undefined;
  const stack = span.stack.filter((t) => !isPending(t));

  return (
    <motion.aside
      role="dialog"
      aria-modal="false"
      aria-labelledby={headingId}
      initial={sheet ? { y: "100%" } : { x: "100%" }}
      animate={{ x: 0, y: 0 }}
      exit={sheet ? { y: "100%" } : { x: "100%" }}
      transition={{ type: "spring", damping: 34, stiffness: 320 }}
      className={`fixed z-50 flex flex-col border-line-strong bg-paper shadow-[0_0_60px_-20px_rgba(28,26,23,0.45)] ${
        sheet ? "inset-x-0 bottom-0 max-h-[85vh] rounded-t-2xl border-t" : "inset-y-0 right-0 w-[min(31rem,100vw)] border-l"
      }`}
    >
      <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3">
        <p className="label-mono">{d.heading}</p>
        <button
          type="button"
          onClick={onClose}
          className="rounded-full border border-line-strong px-3 py-1 font-mono text-[11px] text-muted transition-colors hover:border-ink hover:text-ink"
        >
          {d.close} <span aria-hidden="true">· esc</span>
        </button>
      </div>

      <div ref={scrollRef} className="flex-1 space-y-8 overflow-y-auto px-5 pb-10 pt-6">
        {/* identity */}
        <header>
          <p className="mb-3 flex items-center gap-2 font-mono text-[11px]">
            <span className="size-2 rounded-full" style={{ background: color }} />
            <span style={{ color }}>{traceView.services[span.service]}</span>
            <span className="text-muted">
              · {d.spanId}: {span.id}
            </span>
          </p>
          <h3 ref={headingRef} id={headingId} tabIndex={-1} className="font-display text-[2rem] leading-[1.05] outline-none">
            {span.name}
          </h3>
          <p className="mt-2 text-[15px] text-ink/85">{span.org}</p>
          <p className="mt-1 font-mono text-xs text-muted">
            {[spanDates(span, traceView), span.instant ? null : duration, span.location].filter(Boolean).join(" · ")}
            {placement?.ongoing && <span className="text-req"> · {traceView.ongoing}</span>}
          </p>
          {parent && (
            <p className="mt-2 font-mono text-[11px] text-muted">
              {d.parent}:{" "}
              <button type="button" onClick={() => onSelect(parent.id)} className="underline decoration-line-strong underline-offset-4 hover:text-req">
                {parent.name}
              </button>
            </p>
          )}
        </header>

        {/* attributes */}
        {Object.keys(span.attributes).length > 0 && (
          <section>
            <Label>{d.attributes}</Label>
            <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 font-mono text-xs">
              {Object.entries(span.attributes).map(([k, v]) => (
                <div key={k} className="contents">
                  <dt className="text-muted">{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {/* what I built */}
        {span.bullets.length > 0 && (
          <section>
            <Label>{d.built}</Label>
            <ul className="space-y-2 text-[15px] leading-relaxed text-ink/85">
              {span.bullets.map((b) => (
                <li key={b} className="flex gap-3">
                  <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0" style={{ background: color }} />
                  {isPending(b) ? <span className="italic text-muted">{traceView.pending}</span> : b}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* metrics as span attributes */}
        {span.metrics && span.metrics.length > 0 && (
          <section>
            <Label>{d.metrics}</Label>
            <dl className="grid grid-cols-2 gap-x-4 gap-y-5">
              {span.metrics.map((m) => (
                <div key={m.label} className={`flex flex-col ${m.value.length > 12 ? "col-span-2" : ""}`}>
                  <dt className="mt-1 font-mono text-[11px] text-muted">{m.label}</dt>
                  <dd className="order-first font-display text-[1.9rem] leading-none">{m.value}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {/* span events */}
        {span.events && span.events.length > 0 && (
          <section>
            <Label>{d.events}</Label>
            <ol className="space-y-2 font-mono text-xs">
              {span.events.map((e) => {
                const m = eventMonth(e, placement);
                return (
                  <li key={e.label} className="flex items-baseline gap-3">
                    <span aria-hidden="true" className="inline-block size-2 shrink-0 translate-y-[-1px] rotate-45 border-[1.5px] border-ink" />
                    <span className="w-20 shrink-0 text-muted">{m !== null ? fmtMonth(m) : "—"}</span>
                    <span>{e.label}</span>
                  </li>
                );
              })}
            </ol>
          </section>
        )}

        {/* the system, running */}
        {flow && (
          <section>
            <Label>{d.running}</Label>
            <SystemFlow config={flow} compact />
          </section>
        )}

        {/* child spans */}
        {kids.length > 0 && (
          <section>
            <Label>{d.children}</Label>
            <ul className="space-y-1.5">
              {kids.map((k) => (
                <li key={k.id}>
                  <button
                    type="button"
                    onClick={() => onSelect(k.id)}
                    className="flex w-full items-center gap-2.5 rounded-lg border border-line px-3 py-2 text-left text-sm transition-colors hover:border-line-strong hover:bg-paper-2"
                  >
                    <span className="size-2 shrink-0 rounded-full" style={{ background: SERVICE_COLOR[k.service] }} />
                    <span className="flex-1 truncate">{k.name}</span>
                    <span className="font-mono text-[10.5px] text-muted">{spanDuration(k, place(k, now))}</span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )}

        {span.coAuthors && (
          <section>
            <Label>{d.coAuthors}</Label>
            <p className="text-[15px] text-ink/85">{span.coAuthors.join(", ")}</p>
          </section>
        )}

        {stack.length > 0 && (
          <section>
            <Label>{d.stack}</Label>
            <ul className="flex flex-wrap gap-1.5">
              {stack.map((t) => (
                <Chip key={t}>{t}</Chip>
              ))}
            </ul>
          </section>
        )}

        {span.links && span.links.length > 0 && (
          <section>
            <Label>{d.links}</Label>
            <ul className="space-y-1.5 font-mono text-xs">
              {span.links.map((l) => (
                <li key={l.url}>
                  <SmartLink href={l.url}>{l.label} ↗</SmartLink>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </motion.aside>
  );
}
