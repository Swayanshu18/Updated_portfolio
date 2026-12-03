"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { nl2sqlTables } from "@/content/content";
import { useCue, useFlowSignal } from "@/components/system-flow/context";

const label = "font-mono text-[10.5px] uppercase tracking-[0.08em] text-muted";

/* ---------------- B: matched tables ---------------- */

export function TablesStrip() {
  const { cues } = useFlowSignal();
  const cue = [...cues].reverse().find((c) => c.startsWith("tables:"));
  const matched = new Set(cue ? cue.slice(7).split(",") : []);
  return (
    <div>
      <p className={`${label} mb-3`}>
        Schema context · {matched.size ? `${matched.size} tables matched` : "waiting for a question"}{" "}
        <span className="normal-case tracking-normal">(sample of the 90+)</span>
      </p>
      <ul className="grid grid-cols-2 gap-1.5 sm:grid-cols-4 lg:grid-cols-6">
        {nl2sqlTables.map((t) => {
          const on = matched.has(t);
          return (
            <li
              key={t}
              className={`truncate rounded-md border px-2 py-1 font-mono text-[11px] transition-colors duration-500 ${
                on ? "border-req bg-req/10 text-ink" : "border-line text-muted/80"
              }`}
            >
              {on ? "● " : "○ "}
              {t}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* ---------------- C: repositories counter ---------------- */

const repoNames = ["api-gateway", "billing-svc", "web-console", "agent-hub", "sync-worker", "identity", "reports", "mobile-app"];

export function RepoCounter() {
  const { active } = useFlowSignal();
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);
  const target = 250;

  useEffect(() => {
    if (reduce) return setN(target);
    if (!active || n >= target) return;
    const t = setTimeout(() => setN((v) => Math.min(target, v + 3 + Math.floor(Math.random() * 5))), 90);
    return () => clearTimeout(t);
  }, [active, n, reduce]);

  const done = n >= target;
  return (
    <div className="flex flex-wrap items-end justify-between gap-6">
      <div>
        <p className={label}>repositories with the workflow</p>
        <p className="font-display mt-1 text-6xl tabular-nums">
          {done ? "250+" : n}
          <span className="ml-2 align-middle font-mono text-sm text-muted">repos</span>
        </p>
      </div>
      <div className="min-w-0 flex-1 sm:max-w-sm">
        <div className="mb-1.5 h-1.5 overflow-hidden rounded-full bg-line">
          <div className="h-full rounded-full bg-res transition-[width] duration-150" style={{ width: `${(n / target) * 100}%` }} />
        </div>
        <p className="truncate font-mono text-[11px] text-muted" aria-hidden="true">
          {done ? "✓ every PR scanned on open" : `scanning ${repoNames[n % repoNames.length]}…`}
        </p>
      </div>
    </div>
  );
}

/* ---------------- D: RUL gauge, ARIMA sparkline, alert → booked ---------------- */

function RulGauge() {
  const show = useCue("rul");
  // needle angle: -90° (0 cycles) … +90° (healthy). 41 cycles left ≈ low-ish.
  const angle = show ? -38 : 70;
  return (
    <div>
      <p className={label}>RUL prediction</p>
      <svg viewBox="0 0 160 92" className="mt-2 w-full max-w-[11rem]" role="img" aria-label="Remaining useful life gauge, illustrative">
        <defs>
          <linearGradient id="rulg" x1="0" x2="1">
            <stop offset="0" stopColor="var(--color-err)" />
            <stop offset=".5" stopColor="var(--color-req)" />
            <stop offset="1" stopColor="var(--color-res)" />
          </linearGradient>
        </defs>
        <path d="M14 82a66 66 0 0 1 132 0" fill="none" stroke="url(#rulg)" strokeWidth="9" strokeLinecap="round" opacity=".85" />
        <motion.line
          x1="80"
          y1="82"
          initial={false}
          animate={{ x2: 80 + 52 * Math.sin((angle * Math.PI) / 180), y2: 82 - 52 * Math.cos((angle * Math.PI) / 180) }}
          transition={{ type: "spring", stiffness: 60, damping: 14 }}
          style={{ stroke: "var(--color-ink)" }}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="80" cy="82" r="5" style={{ fill: "var(--color-ink)" }} />
      </svg>
      <p className="font-mono text-xs">
        <span className={show ? "text-req" : "text-muted"}>{show ? "41 cycles left" : "estimating…"}</span>
        <span className="text-muted"> · model R² 0.77</span>
      </p>
    </div>
  );
}

const history = [18, 22, 20, 25, 23, 27, 26, 30, 28, 33];
const forecast = [34, 36, 39, 41];

function ArimaSparkline() {
  const show = useCue("rul");
  const all = [...history, ...forecast];
  const max = 46;
  const x = (i: number) => (i / (all.length - 1)) * 196 + 2;
  const y = (v: number) => 70 - (v / max) * 62;
  const hist = history.map((v, i) => `${i ? "L" : "M"}${x(i)},${y(v)}`).join(" ");
  const fc = [history.length - 1, ...forecast.map((_, i) => history.length + i)]
    .map((idx, i) => `${i ? "L" : "M"}${x(idx)},${y(all[idx])}`)
    .join(" ");
  const band =
    forecast.map((v, i) => `${i ? "L" : "M"}${x(history.length + i)},${y(v + 3 + i * 1.5)}`).join(" ") +
    " " +
    [...forecast].map((v, i) => [v, i] as const).reverse().map(([v, i]) => `L${x(history.length + i)},${y(v - 3 - i * 1.5)}`).join(" ") +
    "Z";
  return (
    <div>
      <p className={label}>ARIMA demand forecast</p>
      <svg viewBox="0 0 200 74" className="mt-3 w-full max-w-[14rem]" role="img" aria-label="Maintenance demand history and forecast, illustrative">
        <path d={hist} fill="none" style={{ stroke: "var(--color-ink)" }} strokeWidth="1.6" strokeLinejoin="round" />
        <AnimatePresence>
          {show && (
            <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
              <path d={band} style={{ fill: "var(--color-req)" }} opacity=".14" />
              <path d={fc} fill="none" style={{ stroke: "var(--color-req)" }} strokeWidth="1.6" strokeDasharray="4 3" />
            </motion.g>
          )}
        </AnimatePresence>
        <line x1={x(history.length - 1)} x2={x(history.length - 1)} y1="4" y2="72" style={{ stroke: "var(--color-line-strong)" }} strokeDasharray="2 3" />
      </svg>
      <p className="mt-1 font-mono text-xs text-muted">{show ? "demand ↑ next 4 weeks" : "history only"}</p>
    </div>
  );
}

function AlertToBooking() {
  const alert = useCue("alert");
  const booked = useCue("booked");
  const state = booked ? "booked" : alert ? "alert" : "idle";
  const tone = { idle: "border-line text-muted", alert: "border-err/60 bg-err/6 text-err", booked: "border-res/60 bg-res/8 text-res" }[state];
  return (
    <div>
      <p className={label}>alert → service slot</p>
      <div className={`mt-3 rounded-lg border px-3.5 py-3 font-mono text-xs transition-colors duration-500 ${tone}`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={state}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.25 }}
          >
            {state === "idle" && <p>● monitoring pump-07</p>}
            {state === "alert" && <p>▲ pump-07 below RUL threshold</p>}
            {state === "booked" && (
              <>
                <p>✓ service booked</p>
                <p className="mt-1 text-ink/80">Thu · 10:00 · bay 2</p>
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export function MaintenanceStrip() {
  return (
    <div className="grid gap-6 sm:grid-cols-3">
      <RulGauge />
      <ArimaSparkline />
      <AlertToBooking />
    </div>
  );
}

/* ---------------- E: drawn leaf with detections ---------------- */

const boxes = [
  { x: 92, y: 58, w: 34, h: 30, conf: "0.93" },
  { x: 160, y: 96, w: 30, h: 28, conf: "0.91" },
  { x: 118, y: 126, w: 28, h: 26, conf: "0.88" },
];

export function LeafStrip() {
  const scan = useCue("scan");
  const showBoxes = useCue("boxes");
  const showClass = useCue("class");
  const showJson = useCue("json");
  const { run } = useFlowSignal();

  return (
    <div className="grid items-center gap-6 sm:grid-cols-[minmax(0,15rem)_1fr]">
      <svg viewBox="0 0 260 200" className="w-full" role="img" aria-label="Illustrated leaf with detected pests outlined">
        {/* leaf */}
        <path
          d="M30 170C40 90 100 30 230 22c-6 120-70 168-170 160-12-1-22-5-30-12Z"
          style={{ fill: "color-mix(in srgb, var(--color-res) 22%, var(--color-card))", stroke: "var(--color-res)" }}
          strokeWidth="1.5"
        />
        <path d="M34 168C90 120 150 70 226 26" fill="none" style={{ stroke: "var(--color-res)" }} strokeWidth="1.4" opacity=".7" />
        {[0.25, 0.42, 0.58, 0.74].map((t, i) => {
          const px = 34 + (226 - 34) * t;
          const py = 168 + (26 - 168) * t;
          return (
            <g key={i} style={{ stroke: "var(--color-res)" }} strokeWidth="1" opacity=".5" fill="none">
              <path d={`M${px},${py} q ${10 + i * 3},${22 - i * 2} ${28 - i * 3},${30 - i * 4}`} />
              <path d={`M${px},${py} q ${-14 + i},${-6 - i} ${-20 + i * 2},${-22 + i * 2}`} />
            </g>
          );
        })}
        {/* blight spots */}
        {[[110, 72], [174, 108], [132, 138], [70, 140]].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r={i === 3 ? 5 : 6} style={{ fill: "color-mix(in srgb, var(--color-req) 55%, #6b4a1f)" }} opacity=".75" />
        ))}

        {/* scan line */}
        {scan && !showBoxes && (
          <motion.line
            key={`scan-${run}`}
            x1="10"
            x2="250"
            initial={{ y1: 10, y2: 10, opacity: 0.9 }}
            animate={{ y1: 190, y2: 190, opacity: 0.4 }}
            transition={{ duration: 0.9, ease: "easeInOut" }}
            style={{ stroke: "var(--color-req)" }}
            strokeWidth="1.5"
          />
        )}

        {/* detections */}
        {showBoxes &&
          boxes.map((b, i) => (
            <motion.g
              key={`${run}-${i}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.18, duration: 0.3 }}
            >
              <rect x={b.x} y={b.y} width={b.w} height={b.h} rx="3" fill="none" style={{ stroke: "var(--color-req)" }} strokeWidth="1.6" />
              <rect x={b.x} y={b.y - 11} width="44" height="11" rx="2" style={{ fill: "var(--color-req)" }} />
              <text x={b.x + 3} y={b.y - 3} fontSize="8" style={{ fill: "#fff", fontFamily: "var(--font-mono)" }}>
                pest {b.conf}
              </text>
            </motion.g>
          ))}

        {showClass && (
          <motion.g key={`class-${run}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
            <rect x="128" y="160" width="124" height="22" rx="11" style={{ fill: "var(--color-ink)" }} />
            <text x="190" y="175" textAnchor="middle" fontSize="10" style={{ fill: "var(--color-paper)", fontFamily: "var(--font-mono)" }}>
              leaf_blight · 0.97
            </text>
          </motion.g>
        )}
      </svg>

      <div className="min-w-0">
        <p className={`${label} mb-2`}>response body</p>
        <pre
          className={`overflow-x-auto rounded-lg border border-line bg-paper-2/70 p-3 font-mono text-[11.5px] leading-relaxed transition-opacity duration-500 ${
            showJson ? "opacity-100" : "opacity-35"
          }`}
        >
          {showJson
            ? `{
  "pests": 3,
  "boxes": [[92,58,34,30], [160,96,30,28], [118,126,28,26]],
  "disease": "leaf_blight",
  "confidence": 0.97
}`
            : `{\n  …waiting for inference\n}`}
        </pre>
      </div>
    </div>
  );
}

/* ---------------- switch used by the Systems section ---------------- */

export function ProjectToy({ id }: { id: "tables" | "repos" | "maintenance" | "leaf" }) {
  switch (id) {
    case "tables":
      return <TablesStrip />;
    case "repos":
      return <RepoCounter />;
    case "maintenance":
      return <MaintenanceStrip />;
    case "leaf":
      return <LeafStrip />;
  }
}
