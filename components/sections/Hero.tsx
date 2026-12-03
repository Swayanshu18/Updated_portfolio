"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { hero, site, trace } from "@/content/content";
import { Rich } from "@/components/ui";

/**
 * Hero toy: the request card. "Send" fires POST /swayanshu toward the gateway;
 * the packet's arrival is the cue to scroll and follow it.
 */
function RequestCard() {
  const reduce = useReducedMotion();
  const [shot, setShot] = useState(0);
  const [arrived, setArrived] = useState(false);

  useEffect(() => {
    if (reduce === false) {
      const t = setTimeout(() => setShot(1), 700);
      return () => clearTimeout(t);
    }
  }, [reduce]);

  const send = () => {
    setArrived(false);
    setShot((s) => s + 1);
    if (reduce) setArrived(true);
  };

  return (
    <div className="card relative overflow-hidden font-mono text-[12.5px] leading-6">
      <div className="flex items-center justify-between border-b border-line px-4 py-2 text-[11px] text-muted">
        <span>client · outbound</span>
        <span>trace {trace.traceId}</span>
      </div>
      <div className="px-4 py-4">
        <p>
          <span className="font-semibold text-req">{trace.method}</span> <span className="text-ink">{trace.path}</span>{" "}
          <span className="text-muted">HTTP/1.1</span>
        </p>
        {hero.headers.map(([k, v]) => (
          <p key={k}>
            <span className="text-muted">{k}:</span> <span className="text-ink/85">{v}</span>
          </p>
        ))}
      </div>

      {/* the wire to the gateway */}
      <div className="relative mx-4 mb-4 flex items-center gap-3">
        <span className="size-2 shrink-0 rounded-full bg-ink" aria-hidden="true" />
        <div className="relative h-px flex-1 bg-line-strong" aria-hidden="true">
          {shot > 0 && !reduce && (
            <motion.span
              key={shot}
              className="absolute -top-[4.5px] left-0 size-2.5 rounded-full bg-req shadow-[0_0_0_6px_color-mix(in_srgb,var(--color-req)_18%,transparent)]"
              initial={{ left: "0%", opacity: 1 }}
              animate={{ left: "100%", opacity: [1, 1, 0] }}
              transition={{ duration: 1.1, ease: "easeInOut", times: [0, 0.9, 1] }}
              onAnimationComplete={() => setArrived(true)}
            />
          )}
        </div>
        <span
          className={`shrink-0 rounded-md border px-2 py-0.5 text-[11px] transition-colors duration-500 ${
            arrived ? "border-req text-req" : "border-line-strong text-muted"
          }`}
        >
          gateway
        </span>
      </div>

      <div className="flex items-center justify-between border-t border-line px-4 py-2.5 text-[11px]">
        <span className={arrived ? "text-res" : "text-muted"} aria-live="polite">
          {arrived ? "+12 ms  accepted · routing…" : "+0 ms  ready"}
        </span>
        <button
          type="button"
          onClick={send}
          className="rounded-full border border-ink/25 px-3 py-1 text-ink transition-colors hover:border-req hover:text-req"
        >
          ↵ send again
        </button>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" data-hop="client" aria-labelledby="hero-title" className="pb-24 pt-10 sm:pb-32 sm:pt-20">
      <div className="mb-10 flex items-center gap-3 font-mono text-xs text-muted">
        <span className="text-req">+0 ms</span>
        <span aria-hidden="true">·</span>
        <span className="uppercase tracking-[0.12em]">client</span>
        <span aria-hidden="true" className="h-px flex-1 bg-line-strong" />
      </div>

      <div className="grid items-end gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
        <div>
          <p className="label-mono mb-5">{hero.eyebrow}</p>
          <h1 id="hero-title" className="font-display text-[3.6rem] sm:text-[5.5rem] lg:text-[6.4rem]">
            {site.name}
          </h1>
          <p className="font-display mt-4 text-[2rem] leading-[1.1] text-ink/90 sm:text-[2.6rem]">
            <Rich text={site.tagline} />
          </p>
          <p className="mt-7 max-w-lg text-[15.5px] leading-relaxed text-muted">{hero.intro}</p>

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a
              href="#experience"
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm text-paper transition-colors hover:bg-req"
            >
              {hero.primaryCta}
              <span aria-hidden="true" className="transition-transform group-hover:translate-y-0.5">
                ↓
              </span>
            </a>
            <a href="#read" className="text-sm underline decoration-line-strong underline-offset-4 hover:text-req hover:decoration-req">
              {hero.secondaryCta}
            </a>
          </div>
        </div>

        <RequestCard />
      </div>

      <p className="mt-16 font-mono text-[11.5px] text-muted">
        <span aria-hidden="true">// </span>
        {site.honesty}
      </p>
    </section>
  );
}
