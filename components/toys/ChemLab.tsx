"use client";

import { AnimatePresence, motion, useInView } from "framer-motion";
import { useRef } from "react";
import { chemLab } from "@/content/content";
import { useFlowSignal } from "@/components/system-flow/context";
import { NodeTile } from "@/components/system-flow/icons";

/* ---------------- the bench: burner, tripod, flask, stopper ---------------- */

const FLASK = "M88 120 L132 120 Q138 120 134 112 L117 78 L117 48 L103 48 L103 78 L86 112 Q82 120 88 120 Z";

function Bench({ flame, stopper, warn, bubbling, valid }: { flame: boolean; stopper: boolean; warn: boolean; bubbling: boolean; valid: boolean }) {
  const zone = warn ? "var(--color-err)" : valid ? "var(--color-res)" : "color-mix(in srgb, var(--color-ink) 28%, transparent)";
  const zoneLabel = warn ? chemLab.colliderUnsafe : valid ? chemLab.colliderOk : chemLab.collider;
  return (
    <svg viewBox="0 0 220 196" className="h-full w-full" aria-hidden="true">
      <defs>
        <clipPath id="chem-flask">
          <path d={FLASK} />
        </clipPath>
        <linearGradient id="chem-flame" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="var(--color-sec)" />
          <stop offset="0.45" stopColor="var(--color-req)" />
          <stop offset="1" stopColor="#f5b041" />
        </linearGradient>
      </defs>

      {/* collider zone the VR app tracks */}
      <motion.rect
        x="64"
        y="24"
        width="92"
        height="150"
        rx="14"
        fill="none"
        strokeWidth="1.4"
        strokeDasharray="4 4"
        animate={{ stroke: zone }}
        transition={{ duration: 0.3 }}
      />
      <text x="110" y="16" textAnchor="middle" className="font-mono" fontSize="9" fill={warn ? "var(--color-err)" : valid ? "var(--color-res)" : "var(--color-muted)"}>
        {zoneLabel}
      </text>

      {/* bench */}
      <rect x="8" y="174" width="204" height="9" rx="2" fill="var(--color-paper-2)" stroke="var(--color-line-strong)" />

      {/* tripod + gauze */}
      <g stroke="var(--color-muted)" strokeWidth="2" strokeLinecap="round">
        <line x1="84" y1="174" x2="93" y2="122" />
        <line x1="136" y1="174" x2="127" y2="122" />
        <line x1="80" y1="121" x2="140" y2="121" strokeWidth="2.5" />
      </g>

      {/* burner */}
      <rect x="96" y="165" width="28" height="9" rx="2" fill="var(--color-muted)" />
      <rect x="105" y="146" width="10" height="20" rx="1.5" fill="color-mix(in srgb, var(--color-muted) 80%, var(--color-ink))" />
      <AnimatePresence>
        {flame && (
          <motion.path
            key="flame"
            d="M110 146 C100 138 105 130 110 123 C115 130 120 138 110 146 Z"
            fill="url(#chem-flame)"
            style={{ transformOrigin: "110px 146px" }}
            initial={{ scaleY: 0, opacity: 0 }}
            animate={{ scaleY: [1, 0.86, 1.06, 0.92, 1], opacity: 1 }}
            exit={{ scaleY: 0, opacity: 0 }}
            transition={{ scaleY: { duration: 0.9, repeat: Infinity }, opacity: { duration: 0.2 } }}
          />
        )}
      </AnimatePresence>

      {/* flask */}
      <motion.g animate={warn ? { x: [0, -1.4, 1.4, -1, 0] } : { x: 0 }} transition={warn ? { duration: 0.45, repeat: Infinity } : { duration: 0.2 }}>
        <g clipPath="url(#chem-flask)">
          <rect x="80" y="94" width="60" height="30" fill="color-mix(in srgb, var(--color-sec) 32%, transparent)" />
          {bubbling &&
            [0, 1, 2, 3, 4].map((i) => (
              <motion.circle
                key={i}
                cx={98 + i * 6}
                r={1.6 + (i % 2)}
                fill="var(--color-card)"
                initial={{ cy: 118, opacity: 0 }}
                animate={{ cy: [118, 97], opacity: [0, 1, 0] }}
                transition={{ duration: 1 + (i % 3) * 0.25, repeat: Infinity, delay: i * 0.18, ease: "easeOut" }}
              />
            ))}
        </g>
        <motion.path
          d={FLASK}
          fill="color-mix(in srgb, var(--color-card) 55%, transparent)"
          strokeWidth="2"
          animate={{ stroke: warn ? "var(--color-err)" : "var(--color-ink)" }}
          fillOpacity={0.55}
        />
        {/* stopper */}
        <motion.rect
          x="100.5"
          y="38"
          width="19"
          height="12"
          rx="2.5"
          fill="color-mix(in srgb, var(--color-ink) 72%, var(--color-req))"
          animate={stopper ? { y: 0, x: 0, rotate: 0, opacity: 1 } : { y: -22, x: 26, rotate: 28, opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          style={{ transformOrigin: "110px 44px" }}
        />
        {warn && (
          <motion.text
            x="110"
            y="108"
            textAnchor="middle"
            fontSize="15"
            fontWeight="700"
            fill="var(--color-err)"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0.4, 1] }}
            transition={{ duration: 0.8, repeat: Infinity }}
          >
            !
          </motion.text>
        )}
      </motion.g>
    </svg>
  );
}

/* ---------------- tutor chat ---------------- */

type Line =
  | { id: string; who: "agent"; tone: "err" | "ok"; text: string }
  | { id: string; who: "you" | "tutor"; text: string; gloss?: string; note?: string; lang?: boolean };

function Bubble({ line }: { line: Line }) {
  if (line.who === "agent") {
    return (
      <p className={`font-mono text-[11px] ${line.tone === "err" ? "text-err" : "text-res"}`}>
        {line.tone === "err" ? "!" : "✓"} {line.text}
      </p>
    );
  }
  const you = line.who === "you";
  return (
    <div className={`flex items-end gap-2 ${you ? "justify-end" : ""}`}>
      {!you && (
        <svg viewBox="0 0 30 30" className="size-7 shrink-0" aria-hidden="true">
          <NodeTile kind="llm" x={0} y={0} size={30} />
        </svg>
      )}
      <div
        className={`max-w-[17rem] rounded-2xl px-3 py-2 text-[13px] leading-snug ${
          you ? "rounded-br-sm bg-ink text-paper" : "rounded-bl-sm border border-line-strong bg-card"
        }`}
      >
        <p className="mb-0.5 font-mono text-[10px] opacity-70">
          {you ? chemLab.you : chemLab.tutor}
          {line.lang && <> · {chemLab.lang}</>}
        </p>
        <p lang={line.lang ? "hi" : undefined}>{line.text}</p>
        {line.gloss && <p className="mt-1 text-[11.5px] italic opacity-70">{line.gloss}</p>}
        {line.note && <p className="mt-1 font-mono text-[10px] opacity-60">{line.note}</p>}
      </div>
    </div>
  );
}

/* ---------------- pilot results ---------------- */

function Pilot() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.5 });
  const p = chemLab.pilot;
  const bars = [p.before, p.after];
  return (
    <div ref={ref} className="flex flex-col gap-4">
      <p className="label-mono">
        {p.heading} · {p.students}
      </p>
      <div className="grid gap-4 md:grid-cols-2 md:gap-10 lg:grid-cols-1 lg:gap-4">
      <div>
        <p className="mb-2 flex items-baseline justify-between font-mono text-[11px] text-muted">
          {p.knowledge}
          <span className="rounded-full bg-res/12 px-2 py-0.5 text-res">{p.delta}</span>
        </p>
        <div className="space-y-2">
          {bars.map((b, i) => (
            <div key={b.label} className="grid grid-cols-[3.2rem_1fr_2.4rem] items-center gap-2 font-mono text-[11px]">
              <span className="text-muted">{b.label}</span>
              <span className="h-2.5 overflow-hidden rounded-full bg-line">
                <motion.span
                  className="block h-full rounded-full"
                  style={{ background: i === 0 ? "var(--color-muted)" : "var(--color-res)" }}
                  initial={{ width: 0 }}
                  animate={{ width: seen ? `${b.value}%` : 0 }}
                  transition={{ duration: 1, delay: 0.2 + i * 0.35, ease: "easeOut" }}
                />
              </span>
              <span className="text-right tabular-nums">{b.value}%</span>
            </div>
          ))}
        </div>
      </div>
      <div>
        <p className="mb-2 flex items-baseline justify-between font-mono text-[11px] text-muted">
          {p.engagement.label}
          <span className="text-ink tabular-nums">
            {p.engagement.value}/{p.engagement.max}
          </span>
        </p>
        <div className="flex gap-1.5" aria-hidden="true">
          {Array.from({ length: p.engagement.max }, (_, i) => {
            const fill = Math.max(0, Math.min(1, p.engagement.value - i));
            return (
              <span key={i} className="relative h-2.5 flex-1 overflow-hidden rounded-full bg-line">
                <motion.span
                  className="absolute inset-y-0 left-0 rounded-full bg-req"
                  initial={{ width: 0 }}
                  animate={{ width: seen ? `${fill * 100}%` : 0 }}
                  transition={{ duration: 0.4, delay: 0.9 + i * 0.12 }}
                />
              </span>
            );
          })}
        </div>
      </div>
      </div>
    </div>
  );
}

/* ---------------- strip under the ChemVR diagram ---------------- */

export function ChemLabStrip() {
  const { cues, seq } = useFlowSignal();
  const has = (c: string) => cues.includes(c);

  const scene =
    seq === "safe"
      ? { stopper: !has("unstopper"), flame: has("heat"), warn: false, valid: has("valid"), bubbling: has("ok") }
      : seq === "unsafe"
        ? { stopper: !has("fix"), flame: has("heat"), warn: has("warn") && !has("fix"), valid: false, bubbling: has("fix") }
        : { stopper: true, flame: false, warn: false, valid: false, bubbling: false };

  const lines: Line[] = [];
  if (seq === "unsafe") {
    if (has("warn")) lines.push({ id: "u1", who: "agent", tone: "err", text: chemLab.unsafeAgent });
    if (has("fix")) lines.push({ id: "u2", who: "tutor", text: chemLab.fix });
  } else if (seq === "ask") {
    if (has("ask")) lines.push({ id: "a1", who: "you", text: chemLab.question.text, gloss: chemLab.question.gloss, lang: true });
    if (has("answer"))
      lines.push({ id: "a2", who: "tutor", text: chemLab.answer.text, gloss: chemLab.answer.gloss, note: chemLab.answer.note, lang: true });
  } else if (seq === "safe") {
    if (has("valid")) lines.push({ id: "s1", who: "agent", tone: "ok", text: chemLab.validAgent });
    if (has("ok")) lines.push({ id: "s2", who: "tutor", text: chemLab.ok });
  }

  return (
    <div className="grid gap-6 md:grid-cols-[13rem_1fr] lg:grid-cols-[13rem_1fr_14rem] lg:gap-8">
      <div className="mx-auto aspect-[220/196] w-full max-w-[13rem]">
        <Bench {...scene} />
      </div>

      <div className="flex min-h-[9.5rem] flex-col justify-end gap-2.5" aria-live="polite">
        {lines.length === 0 && <p className="font-mono text-[11px] text-muted">{chemLab.idle}</p>}
        <AnimatePresence initial={false}>
          {lines.map((l) => (
            <motion.div key={`${seq}-${l.id}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
              <Bubble line={l} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="md:col-span-2 lg:col-span-1 lg:border-l lg:border-line lg:pl-8">
        <Pilot />
      </div>
    </div>
  );
}
