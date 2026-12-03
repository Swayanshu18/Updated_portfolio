"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { sleep, useMediaQuery } from "@/lib/hooks";
import { edgePoints, fitFont, keyframes, layoutFor, toPath, travelSeconds } from "./geometry";
import { NodeTile } from "./icons";
import { LogConsole, parseLine, type LogEntry } from "./LogConsole";
import type { FlowConfig, FlowStep, PacketKind } from "./types";
import { FlowContext } from "./context";

const PACKET_COLOR: Record<PacketKind, string> = {
  request: "var(--color-req)",
  response: "var(--color-res)",
  error: "var(--color-err)",
};

type Mark = "hl" | "pass" | "fail";
const MARK_COLOR: Record<Mark, string> = {
  hl: "var(--color-req)",
  pass: "var(--color-res)",
  fail: "var(--color-err)",
};

interface LivePacket {
  id: number;
  kind: PacketKind;
  xs: number[];
  ys: number[];
  times: number[];
  dur: number;
}

const MAX_LOG_LINES = 7;

export interface SystemFlowProps {
  config: FlowConfig;
  /** optional custom visual (gauge, sparkline, leaf…) shown in a strip under the diagram */
  aside?: React.ReactNode;
  /** force the narrow (mobile) layout, e.g. inside the trace view's details panel */
  compact?: boolean;
}

export function SystemFlow({ config, aside, compact = false }: SystemFlowProps) {
  const uid = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef, { amount: 0.25 });
  const reduce = useReducedMotion();
  const narrowScreen = useMediaQuery("(max-width: 640px)");
  const mobile = compact || narrowScreen;
  const layout = useMemo(() => layoutFor(config, mobile), [config, mobile]);

  const chips = config.interaction?.kind === "chips" ? config.interaction : undefined;
  const trigger = config.interaction?.kind === "trigger" ? config.interaction : undefined;

  const [seq, setSeq] = useState(chips ? chips.options[0].sequence : config.defaultSequence);
  const [chip, setChip] = useState(chips?.options[0].id);
  const [triggered, setTriggered] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [hasPlayed, setHasPlayed] = useState(false);
  const [runKey, setRunKey] = useState(0);

  const [packets, setPackets] = useState<LivePacket[]>([]);
  const [pulses, setPulses] = useState<Record<string, { n: number; kind: PacketKind }>>({});
  const [marks, setMarks] = useState<Record<string, Mark>>({});
  const [status, setStatus] = useState<FlowStep["status"] | null>(null);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [cues, setCues] = useState<string[]>([]);
  const [run, setRun] = useState(0);

  // refs the async runner reads without re-subscribing
  const layoutRef = useRef(layout);
  const visibleRef = useRef(false);
  const playingRef = useRef(false);
  const reduceRef = useRef(false);
  const tokenRef = useRef(0);
  const idRef = useRef(0);
  layoutRef.current = layout;
  visibleRef.current = inView;
  playingRef.current = playing;
  reduceRef.current = !!reduce;

  // autoplay unless the user prefers reduced motion (then: static + play button)
  useEffect(() => {
    if (reduce === null) return;
    setPlaying(!reduce);
  }, [reduce]);

  useEffect(() => {
    if (playing) setHasPlayed(true);
  }, [playing]);

  const edgeMap = useMemo(() => Object.fromEntries(config.edges.map((e) => [e.id, e])), [config]);

  const pushLogs = useCallback((lines: string[], t: string) => {
    setLogs((prev) =>
      [...prev, ...lines.map((l) => ({ id: ++idRef.current, t, ...parseLine(l) }))].slice(-MAX_LOG_LINES),
    );
  }, []);

  /* ---------------- the sequence runner ---------------- */
  useEffect(() => {
    const token = ++tokenRef.current;
    const alive = () => token === tokenRef.current;
    // resolves when the diagram is on screen and playing; false if this run was superseded
    const gate = () =>
      new Promise<boolean>((resolve) => {
        const tick = () => {
          if (!alive()) return resolve(false);
          if (visibleRef.current && playingRef.current) return resolve(true);
          setTimeout(tick, 160);
        };
        tick();
      });

    (async () => {
      while (alive()) {
        if (!(await gate())) return;
        setMarks({});
        setStatus(null);
        setCues([]);
        setRun((r) => r + 1);
        let clock = 0;

        for (const step of config.sequences[seq] ?? []) {
          if (!(await gate())) return;
          const L = layoutRef.current;
          const spawned: (LivePacket & { target: string })[] = [];

          for (const hop of step.hops ?? []) {
            const edge = edgeMap[hop.edge];
            if (!edge) continue;
            let pts = edgePoints(edge, L);
            if (hop.reverse) pts = [...pts].reverse();
            const kf = keyframes(pts);
            spawned.push({
              id: ++idRef.current,
              kind: hop.kind ?? "request",
              xs: kf.xs,
              ys: kf.ys,
              times: kf.times,
              dur: travelSeconds(kf.length),
              target: hop.reverse ? edge.from : edge.to,
            });
          }

          if (spawned.length) {
            setPackets((p) => [...p, ...spawned]);
            await sleep(Math.max(...spawned.map((s) => s.dur)) * 1000);
            if (!alive()) return;
            const ids = new Set(spawned.map((s) => s.id));
            setPackets((p) => p.filter((x) => !ids.has(x.id)));
            setPulses((prev) => {
              const next = { ...prev };
              for (const s of spawned) next[s.target] = { n: (prev[s.target]?.n ?? 0) + 1, kind: s.kind };
              return next;
            });
          }

          clock += step.ms ?? 0;
          if (step.log) pushLogs(step.log, `+${clock}ms`);
          if (step.highlight || step.fail || step.pass) {
            setMarks((m) => {
              const next = { ...m };
              step.highlight?.forEach((id) => (next[id] = "hl"));
              if (step.pass) next[step.pass] = "pass";
              if (step.fail) next[step.fail] = "fail";
              return next;
            });
          }
          if (step.status) setStatus(step.status);
          if (step.cue) setCues((c) => [...c, step.cue!]);
          await sleep(200 + (step.hold ?? 0));
          if (!alive()) return;
        }

        // reduced motion: one run per press of "play"
        if (reduceRef.current) setPlaying(false);
        await sleep(1400);
      }
    })();

    return () => {
      tokenRef.current++;
      // an interrupted run must not leave packets frozen mid-edge
      setPackets([]);
    };
  }, [seq, runKey, config, edgeMap, pushLogs]);

  // packets carry layout-specific coordinates; drop them if the layout flips
  useEffect(() => {
    setPackets([]);
  }, [mobile]);

  const restart = (nextSeq: string) => {
    setPackets([]);
    setMarks({});
    setStatus(null);
    setSeq(nextSeq);
    setRunKey((k) => k + 1); // restarts the runner even when the sequence name is unchanged
    setPlaying(true);
  };

  const onTrigger = () => {
    if (!trigger) return;
    if (!triggered) {
      setTriggered(true);
      if (trigger.onTrigger) pushLogs(trigger.onTrigger, "admin");
      restart(trigger.sequence);
    } else {
      setTriggered(false);
      if (trigger.onReset) pushLogs(trigger.onReset, "admin");
      restart(config.defaultSequence);
    }
  };

  const onChip = (id: string, sequence: string) => {
    setChip(id);
    restart(sequence);
  };

  const titleId = `${uid}-title`;
  const descId = `${uid}-desc`;
  const { nodeW: W, nodeH: H } = layout;
  const showPlayOverlay = !playing && !hasPlayed;

  return (
    <FlowContext.Provider value={{ cues, run, seq, active: playing && inView }}>
    <figure ref={rootRef} className="card overflow-hidden shadow-[0_1px_0_rgba(28,26,23,0.04),0_18px_40px_-28px_rgba(28,26,23,0.35)]">
      {/* header */}
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-2 font-mono text-[11px] text-muted">
          <span
            aria-hidden="true"
            className={`size-1.5 shrink-0 rounded-full ${playing && inView ? "bg-res" : "bg-line-strong"}`}
          />
          <span className="truncate">{config.title}</span>
        </div>
        <div className="flex items-center gap-2">
          {status && (
            <span
              className={`whitespace-nowrap rounded-full px-2 py-0.5 font-mono text-[11px] font-medium ${
                status.tone === "err" ? "bg-err/12 text-err" : status.tone === "ok" ? "bg-res/12 text-res" : "bg-ink/8 text-ink"
              }`}
            >
              {status.code}
            </span>
          )}
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? `Pause ${config.title} animation` : `Play ${config.title} animation`}
            className="whitespace-nowrap rounded-md px-2 py-1 font-mono text-[11px] text-muted transition-colors hover:bg-ink/6 hover:text-ink"
          >
            {playing ? "❚❚ pause" : "▶ play"}
          </button>
        </div>
      </div>

      <div>
        {/* diagram */}
        <div className="relative px-2 py-3 sm:px-4 sm:py-5">
          <svg
            viewBox={`0 0 ${layout.w} ${layout.h}`}
            role="img"
            aria-labelledby={`${titleId} ${descId}`}
            className="block h-auto w-full"
          >
            <title id={titleId}>{config.title}</title>
            <desc id={descId}>{config.ariaLabel}</desc>

            {/* edges */}
            <g fill="none" strokeLinejoin="round" strokeLinecap="round">
              {config.edges.map((e) => (
                <path key={e.id} d={toPath(edgePoints(e, layout))} style={{ stroke: "var(--color-line-strong)" }} strokeWidth={1.5} />
              ))}
            </g>

            {/* packets travel under the node boxes, so they appear to leave and enter them */}
            <g aria-hidden="true">
              {packets.map((p) => (
                <g key={p.id}>
                  <motion.circle
                    r={11}
                    style={{ fill: PACKET_COLOR[p.kind] }}
                    opacity={0.16}
                    initial={{ cx: p.xs[0], cy: p.ys[0] }}
                    animate={{ cx: p.xs, cy: p.ys }}
                    transition={{ duration: p.dur, times: p.times, ease: "linear" }}
                  />
                  <motion.circle
                    r={4.5}
                    style={{ fill: PACKET_COLOR[p.kind] }}
                    initial={{ cx: p.xs[0], cy: p.ys[0] }}
                    animate={{ cx: p.xs, cy: p.ys }}
                    transition={{ duration: p.dur, times: p.times, ease: "linear" }}
                  />
                </g>
              ))}
            </g>

            {/* nodes */}
            {config.nodes.map((n) => {
              const c = layout.pos[n.id];
              const mark = marks[n.id];
              const pulse = pulses[n.id];
              const textW = W - 60;
              const sub = mobile ? n.subMobile ?? n.sub : n.sub;
              return (
                <g key={n.id} transform={`translate(${c.x - W / 2} ${c.y - H / 2})`}>
                  {pulse && (
                    <motion.rect
                      key={pulse.n}
                      x={-4}
                      y={-4}
                      width={W + 8}
                      height={H + 8}
                      rx={13}
                      fill="none"
                      strokeWidth={2}
                      style={{ stroke: PACKET_COLOR[pulse.kind] }}
                      initial={{ opacity: 0.85 }}
                      animate={{ opacity: 0 }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      aria-hidden="true"
                    />
                  )}
                  <rect
                    width={W}
                    height={H}
                    rx={10}
                    strokeWidth={mark ? 1.6 : 1}
                    style={{
                      fill: mark === "fail" ? "color-mix(in srgb, var(--color-err) 8%, var(--color-card))" : "var(--color-card)",
                      stroke: mark ? MARK_COLOR[mark] : "color-mix(in srgb, var(--color-ink) 70%, transparent)",
                      transition: "stroke 300ms, fill 300ms",
                    }}
                  />
                  <NodeTile
                    kind={n.kind}
                    logo={n.logo}
                    x={11}
                    y={H / 2 - (mobile ? 15 : 16)}
                    size={mobile ? 30 : 32}
                    color={mark ? MARK_COLOR[mark] : undefined}
                  />
                  <text
                    x={mobile ? 50 : 52}
                    y={sub ? H / 2 - 3 : H / 2 + 4}
                    style={{ fontFamily: "var(--font-mono)", fill: "var(--color-ink)" }}
                    fontSize={fitFont(n.label, textW, mobile ? 12 : 12.5, 0.62)}
                    fontWeight={600}
                  >
                    {n.label}
                  </text>
                  {sub && (
                    <text
                      x={mobile ? 50 : 52}
                      y={H / 2 + 13}
                      style={{ fontFamily: "var(--font-sans)", fill: "var(--color-muted)" }}
                      fontSize={fitFont(sub, textW, mobile ? 10.5 : 10.5, 0.54)}
                    >
                      {sub}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>

          {showPlayOverlay && reduce && (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              className="absolute inset-0 m-auto h-fit w-fit rounded-full border border-ink/20 bg-paper px-4 py-2 font-mono text-xs text-ink shadow-sm hover:border-req hover:text-req"
            >
              ▶ Play the request
            </button>
          )}
        </div>

        {aside && <div className="border-t border-line px-4 py-5 sm:px-6">{aside}</div>}
      </div>

      {/* interaction */}
      {config.interaction && (
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line px-4 py-3">
          {trigger && (
            <>
              <button
                type="button"
                onClick={onTrigger}
                aria-pressed={triggered}
                className={`rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors ${
                  triggered
                    ? "border-res/50 text-res hover:bg-res/8"
                    : "border-err/50 text-err hover:bg-err/8"
                }`}
              >
                {triggered ? trigger.resetLabel : trigger.label}
              </button>
              {trigger.hint && <p className="text-[13px] text-muted">{trigger.hint}</p>}
            </>
          )}
          {chips && (
            <div role="group" aria-label={chips.label} className="flex flex-wrap gap-2">
              <span className="label-mono self-center pr-1">{chips.label}</span>
              {chips.options.map((o) => (
                <button
                  key={o.id}
                  type="button"
                  aria-pressed={chip === o.id}
                  onClick={() => onChip(o.id, o.sequence)}
                  className={`rounded-full border px-3 py-1.5 text-left text-[13px] transition-colors ${
                    chip === o.id ? "border-req bg-req/8 text-ink" : "border-line-strong text-muted hover:border-ink/40 hover:text-ink"
                  }`}
                >
                  {o.label}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      <LogConsole entries={logs} label={config.title} />
    </figure>
    </FlowContext.Provider>
  );
}
