"use client";

import { useEffect, useState } from "react";
import { trace, type HopId } from "@/content/content";

interface Position {
  hop: HopId;
  ms: number;
}

/**
 * Scroll marker as a distributed-trace waterfall. The page position maps to a latency:
 * each section is a hop, and progress through it interpolates toward the next hop's start.
 */
function useTracePosition(): Position {
  const [pos, setPos] = useState<Position>({ hop: "client", ms: 0 });

  useEffect(() => {
    let frame = 0;
    const spans = trace.spans;

    const measure = () => {
      frame = 0;
      const line = window.innerHeight * 0.4;
      let current: Position = { hop: "client", ms: 0 };
      for (let i = 0; i < spans.length; i++) {
        const el = document.querySelector<HTMLElement>(`[data-hop="${spans[i].id}"]`);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= line) {
          const progress = Math.min(1, Math.max(0, (line - r.top) / Math.max(1, r.height)));
          const nextStart = spans[i + 1]?.start ?? trace.totalMs;
          current = { hop: spans[i].id, ms: Math.round(spans[i].start + progress * (nextStart - spans[i].start)) };
        }
      }
      // reaching the bottom of the page means the response is back
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
        current = { hop: "response", ms: trace.totalMs };
      }
      setPos((p) => (p.hop === current.hop && p.ms === current.ms ? p : current));
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return pos;
}

const sectionHref: Record<HopId, string> = {
  client: "#top",
  gateway: "#experience",
  auth: "#education",
  agent: "#systems",
  tools: "#research",
  data: "#achievements",
  response: "#contact",
};

export function TraceRail() {
  const { hop, ms } = useTracePosition();
  const total = trace.totalMs;
  const done = hop === "response" && ms >= total;

  return (
    <>
      {/* desktop: waterfall on the left edge */}
      <nav
        aria-label="Request trace: page sections"
        className="fixed left-6 top-1/2 z-30 hidden w-52 -translate-y-1/2 font-mono text-[11px] xl:block"
      >
        <div className="mb-3 flex items-baseline justify-between">
          <span className="text-muted">
            {trace.method} {trace.path}
          </span>
        </div>
        <p className="mb-4 text-2xl tabular-nums text-ink" aria-live="off">
          +{ms}
          <span className="ml-1 text-sm text-muted">ms</span>
        </p>
        <ol className="space-y-1.5">
          {trace.spans.map((s) => {
            const active = s.id === hop;
            const reached = s.start <= ms;
            const left = (s.start / total) * 100;
            const width = Math.max(3, ((s.end - s.start) / total) * 100);
            return (
              <li key={s.id}>
                <a
                  href={sectionHref[s.id]}
                  aria-current={active ? "step" : undefined}
                  className="group block rounded px-1 py-0.5 hover:bg-ink/5"
                >
                  <span
                    className={`block truncate transition-colors ${active ? "text-ink" : reached ? "text-ink/60" : "text-muted/60"}`}
                    style={{ paddingLeft: s.depth * 8 }}
                  >
                    {s.name}
                  </span>
                  <span className="relative mt-1 block h-1.5 rounded-full bg-line/70">
                    <span
                      className={`absolute top-0 h-full rounded-full transition-colors duration-300 ${
                        active ? (s.id === "response" ? "bg-res" : "bg-req") : reached ? "bg-ink/35" : "bg-line-strong"
                      }`}
                      style={{ left: `${left}%`, width: `${Math.min(width, 100 - left)}%` }}
                    />
                  </span>
                </a>
              </li>
            );
          })}
        </ol>
        <p className={`mt-4 transition-colors ${done ? "text-res" : "text-muted/70"}`}>{done ? "200 OK" : "awaiting response…"}</p>
      </nav>

      {/* small screens: slim sticky marker */}
      <div className="fixed inset-x-0 top-0 z-30 border-b border-line bg-paper/85 backdrop-blur xl:hidden" aria-hidden="true">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-1.5 font-mono text-[11px]">
          <span className="text-muted">
            {trace.method} {trace.path}
          </span>
          <span>
            <span className="tabular-nums text-req">+{ms} ms</span> <span className="text-muted">· {hop}</span>
          </span>
        </div>
        <div className="h-[2px] bg-line">
          <div className="h-full bg-req transition-[width] duration-200" style={{ width: `${(ms / total) * 100}%` }} />
        </div>
      </div>
    </>
  );
}
