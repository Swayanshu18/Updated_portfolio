"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { achievements, stack } from "@/content/content";
import { HopHeader, SmartLink } from "@/components/ui";

/* ---------------- Achievements ---------------- */

/** counts up "800+" style values once, when first seen */
function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const m = value.match(/^(\d+)(.*)$/);
  const target = m ? Number(m[1]) : 0;
  const [n, setN] = useState(target);

  useEffect(() => {
    if (!m || reduce || !seen || target < 10) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / 1100);
      setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    setN(0);
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seen, reduce]);

  return <span ref={ref}>{m ? `${n}${m[2]}` : value}</span>;
}

function Achievements() {
  return (
    <section id="achievements" aria-labelledby="achievements-title" className="pt-24 sm:pt-32">
      <HopHeader id="achievements-title" hop="data" title="Stored results, *by the numbers*" />
      <ul className="grid gap-px overflow-hidden rounded-[14px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {achievements.map((a) => (
          <li key={a.label} className="flex flex-col bg-card/90 p-6">
            <p className="font-display text-5xl">
              <CountUp value={a.value} />
            </p>
            <p className="mt-3 text-[15px] leading-snug">{a.label}</p>
            <p className="mt-1 font-mono text-[11px] text-muted">{a.note}</p>
            {a.link && (
              <p className="mt-auto pt-4 font-mono text-xs">
                <SmartLink href={a.link.href}>{a.link.label} ↗</SmartLink>
              </p>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------------- Stack as a layered architecture ---------------- */

function Stack() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { amount: 0.4 });
  const reduce = useReducedMotion();
  const [active, setActive] = useState(-1);
  const [run, setRun] = useState(0);

  // a request descends through the layers: clients → infra
  useEffect(() => {
    if (run === 0 && (!seen || reduce)) return;
    let i = 0;
    setActive(0);
    const t = setInterval(() => {
      i += 1;
      if (i >= stack.length) {
        clearInterval(t);
        setTimeout(() => setActive(-1), 900);
      } else setActive(i);
    }, 520);
    return () => clearInterval(t);
  }, [seen, run, reduce]);

  return (
    <section id="stack" aria-labelledby="stack-title" className="py-24 sm:py-32">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <h2 id="stack-title" className="font-display text-[2.4rem] sm:text-5xl">
          The stack, <em className="italic">layer by layer</em>
        </h2>
        <button
          type="button"
          onClick={() => setRun((r) => r + 1)}
          className="rounded-full border border-ink/25 px-3.5 py-1.5 font-mono text-xs transition-colors hover:border-req hover:text-req"
        >
          ↓ send a request through it
        </button>
      </div>

      <div ref={ref} className="relative">
        {/* the wire the request travels down */}
        <div aria-hidden="true" className="absolute bottom-6 left-[0.9rem] top-6 w-px bg-line-strong sm:left-[1.15rem]" />
        <ol className="space-y-3">
          {stack.map((layer, i) => {
            const on = active === i;
            return (
              <li key={layer.layer} className="relative pl-10 sm:pl-12">
                <motion.span
                  aria-hidden="true"
                  className="absolute left-[0.55rem] top-1/2 size-[0.7rem] -translate-y-1/2 rounded-full border sm:left-[0.8rem]"
                  animate={{
                    backgroundColor: on ? "var(--color-req)" : "var(--color-paper)",
                    borderColor: on ? "var(--color-req)" : "var(--color-line-strong)",
                    scale: on ? 1.25 : 1,
                  }}
                  transition={{ duration: 0.25 }}
                />
                <div
                  className={`card grid gap-3 p-4 transition-colors duration-300 sm:grid-cols-[10rem_1fr] sm:items-center sm:p-5 ${
                    on ? "border-req/70" : ""
                  }`}
                >
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted">{layer.layer}</p>
                    <p className="font-display mt-0.5 text-2xl">{layer.title}</p>
                  </div>
                  <ul className="flex flex-wrap gap-1.5">
                    {layer.items.map((t) => (
                      <li
                        key={t}
                        className={`rounded-md border px-2 py-0.5 font-mono text-[11.5px] transition-colors duration-300 ${
                          on ? "border-req/40 bg-req/8 text-ink" : "border-line-strong/80 bg-paper/60 text-ink/80"
                        }`}
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/** Achievements + Stack share the "data" hop of the trace */
export function DataLayer() {
  return (
    <div data-hop="data">
      <Achievements />
      <Stack />
    </div>
  );
}
