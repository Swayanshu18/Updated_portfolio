"use client";

import { useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { co2Lab } from "@/content/content";

/* Everything below lives in a fixed 640 × 360 "room" and is scaled to the box width. */
const W = 640;
const H = 360;
const MAX = 30;
const FLOOR = 292;
const WINDOW = { x0: 30, x1: 116, y0: 72, y1: 196 };
const MOUTH = { x: 512, y: 158 };
/** the wrist sensor reads the air around the person */
const SENSE = { x: 500, y: 190, r: 125 };
const HISTORY = 48;

interface Bubble {
  alive: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  /** 1 → 0 while leaving through the window */
  fade: number;
}

const ppmLevel = (ppm: number) => (ppm > 1000 ? "high" : ppm > 750 ? "moderate" : "fresh");
const toneVar = { high: "var(--color-err)", moderate: "var(--color-req)", fresh: "var(--color-res)" } as const;

function Room({ open }: { open: boolean }) {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full" aria-hidden="true">
      {/* wall + floor */}
      <rect width={W} height={FLOOR} fill="color-mix(in srgb, var(--color-paper-2) 55%, transparent)" />
      <rect y={FLOOR} width={W} height={H - FLOOR} fill="var(--color-paper-2)" />
      <line x1="0" y1={FLOOR} x2={W} y2={FLOOR} stroke="var(--color-line-strong)" />
      {/* skirting perspective lines */}
      <line x1="0" y1={H} x2="70" y2={FLOOR} stroke="var(--color-line)" />
      <line x1={W} y1={H} x2={W - 70} y2={FLOOR} stroke="var(--color-line)" />

      {/* window: the sash slides up when open, air streams in */}
      <rect x={WINDOW.x0} y={WINDOW.y0} width={WINDOW.x1 - WINDOW.x0} height={WINDOW.y1 - WINDOW.y0} rx="3" fill="color-mix(in srgb, var(--color-sec) 10%, var(--color-card))" stroke="var(--color-line-strong)" strokeWidth="3" />
      <rect
        x={WINDOW.x0 + 4}
        y={open ? WINDOW.y0 + 4 : (WINDOW.y0 + WINDOW.y1) / 2}
        width={WINDOW.x1 - WINDOW.x0 - 8}
        height={(WINDOW.y1 - WINDOW.y0) / 2 - 6}
        fill="color-mix(in srgb, var(--color-sec) 14%, var(--color-card))"
        stroke="var(--color-line-strong)"
        strokeWidth="2"
        style={{ transition: "y 500ms ease" }}
      />
      {open &&
        [0, 1, 2].map((i) => (
          <path
            key={i}
            d={`M${WINDOW.x1 + 18} ${WINDOW.y0 + 40 + i * 28} q 18 -6 36 0 t 36 0`}
            fill="none"
            stroke="var(--color-sec)"
            strokeOpacity="0.45"
            strokeWidth="2"
            strokeLinecap="round"
            className="co2-air"
            style={{ animationDelay: `${i * 0.35}s` }}
          />
        ))}

      {/* plant */}
      <path d="M176 292 l6 -26 h20 l6 26 z" fill="var(--color-muted)" opacity="0.55" />
      {[[-14, -18], [0, -30], [14, -20], [-6, -40], [8, -42]].map(([dx, dy], i) => (
        <ellipse key={i} cx={192 + dx} cy={262 + dy} rx="8" ry="14" transform={`rotate(${dx * 2} ${192 + dx} ${262 + dy})`} fill="var(--color-res)" opacity="0.5" />
      ))}

      {/* desk, laptop, person */}
      <rect x="410" y="226" width="200" height="9" rx="2" fill="var(--color-muted)" opacity="0.75" />
      <line x1="424" y1="235" x2="424" y2={FLOOR} stroke="var(--color-muted)" strokeWidth="5" opacity="0.6" />
      <line x1="596" y1="235" x2="596" y2={FLOOR} stroke="var(--color-muted)" strokeWidth="5" opacity="0.6" />
      <path d="M430 226 l12 -38 h52 l-10 38 z" fill="var(--color-ink)" opacity="0.7" />
      <circle cx="522" cy="150" r="17" fill="var(--color-ink)" opacity="0.78" />
      <path d="M496 226 q0 -50 26 -54 q26 4 26 54 z" fill="var(--color-ink)" opacity="0.7" />
      <path d="M500 196 q-14 18 -26 28" stroke="var(--color-ink)" strokeOpacity="0.7" strokeWidth="9" strokeLinecap="round" fill="none" />
      {/* wrist sensor */}
      <rect x="476" y="214" width="14" height="11" rx="3" fill="var(--color-card)" stroke="var(--color-req)" strokeWidth="2" />
    </svg>
  );
}

/**
 * AR view of a room: the person at the desk keeps exhaling CO₂ "bubbles" that gather around them.
 * Drag through the bubbles to disperse them, or open the window to let them out.
 * The wrist sensor reads the air near the person. Positions are written straight to the DOM.
 */
export function Co2Bubbles() {
  const boxRef = useRef<HTMLDivElement>(null);
  const els = useRef<(HTMLDivElement | null)[]>([]);
  const bubbles = useRef<Bubble[]>([]);
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const scale = useRef(1);
  const openRef = useRef(false);
  const ventedRef = useRef(0);
  const inView = useInView(boxRef, { amount: 0.2 });
  const reduce = useReducedMotion();

  const [open, setOpen] = useState(false);
  const [ppm, setPpm] = useState(1400);
  const [history, setHistory] = useState<number[]>(() => Array(HISTORY).fill(1400));
  const [vented, setVented] = useState(0);

  openRef.current = open;

  // seed a cloud around the person
  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const measure = () => (scale.current = box.clientWidth / W);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(box);
    bubbles.current = Array.from({ length: MAX }, (_, i) => ({
      alive: i < 20,
      x: MOUTH.x - 40 + Math.cos(i * 2.4) * (24 + (i % 5) * 16),
      y: MOUTH.y + 10 + Math.sin(i * 2.4) * (18 + (i % 4) * 12),
      vx: 0,
      vy: 0,
      r: 9 + ((i * 7) % 5) * 3,
      fade: 1,
    }));
    paint();
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function paint() {
    const s = scale.current;
    bubbles.current.forEach((b, i) => {
      const el = els.current[i];
      if (!el) return;
      if (!b.alive) {
        el.style.opacity = "0";
        return;
      }
      const near = Math.hypot(b.x - SENSE.x, b.y - SENSE.y) < SENSE.r;
      el.style.width = el.style.height = `${b.r * 2 * s}px`;
      el.style.transform = `translate(${(b.x - b.r) * s}px, ${(b.y - b.r) * s}px)`;
      el.style.opacity = String(b.fade);
      el.dataset.near = near ? "1" : "0";
      el.dataset.big = b.r >= 15 ? "1" : "0";
      el.style.fontSize = `${Math.max(7, 9 * s)}px`;
    });
  }

  function spawn() {
    const b = bubbles.current.find((x) => !x.alive);
    if (!b) return;
    Object.assign(b, {
      alive: true,
      x: MOUTH.x - 22,
      y: MOUTH.y + 4,
      vx: -0.6 - Math.random() * 0.8,
      vy: (Math.random() - 0.5) * 0.6,
      r: 9 + Math.floor(Math.random() * 5) * 3,
      fade: 1,
    });
  }

  function step(dt: number, ambient: boolean) {
    const win = openRef.current;
    // soft separation so the cloud reads as bubbles, not a blob
    const live = bubbles.current.filter((b) => b.alive && b.fade === 1);
    for (let i = 0; i < live.length; i++) {
      for (let j = i + 1; j < live.length; j++) {
        const a = live[i];
        const c = live[j];
        const dx = c.x - a.x;
        const dy = c.y - a.y;
        const d = Math.hypot(dx, dy) || 1;
        const min = (a.r + c.r) * 0.92;
        if (d < min) {
          const push = ((min - d) / min) * 0.35 * dt;
          a.vx -= (dx / d) * push;
          a.vy -= (dy / d) * push;
          c.vx += (dx / d) * push;
          c.vy += (dy / d) * push;
        }
      }
    }
    const wx = (WINDOW.x0 + WINDOW.x1) / 2;
    const wy = (WINDOW.y0 + WINDOW.y1) / 2;
    for (const b of bubbles.current) {
      if (!b.alive) continue;
      if (b.fade < 1) {
        // leaving through the window
        b.fade -= 0.05 * dt;
        b.x -= 1.2 * dt;
        if (b.fade <= 0) b.alive = false;
        continue;
      }
      if (ambient) {
        // stale air pools around the person; a little wander
        if (!win) {
          b.vx += ((SENSE.x - 30 - b.x) * 0.0005 + (Math.random() - 0.5) * 0.06) * dt;
          b.vy += ((SENSE.y - 20 - b.y) * 0.0005 + (Math.random() - 0.5) * 0.06) * dt;
        } else {
          b.vx += (Math.random() - 0.5) * 0.04 * dt;
          b.vy += (Math.random() - 0.5) * 0.04 * dt;
        }
      }
      if (win) {
        // cross-draught toward the open window
        const dx = wx - b.x;
        const dy = wy - b.y;
        const d = Math.hypot(dx, dy) || 1;
        b.vx += (dx / d) * 0.09 * dt;
        b.vy += (dy / d) * 0.05 * dt;
      }
      const p = pointer.current;
      if (p) {
        const dx = b.x - p.x;
        const dy = b.y - p.y;
        const d = Math.hypot(dx, dy) || 1;
        if (d < 95) {
          const f = ((95 - d) / 95) * 1.3 * dt;
          b.vx += (dx / d) * f;
          b.vy += (dy / d) * f;
        }
      }
      b.vx *= 0.93;
      b.vy *= 0.93;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      // out through the window?
      if (win && b.x - b.r < WINDOW.x1 && b.y > WINDOW.y0 && b.y < WINDOW.y1) {
        b.fade = 0.99;
        ventedRef.current += 1;
        continue;
      }
      b.x = Math.min(W - b.r, Math.max(b.r, b.x));
      b.y = Math.min(FLOOR - b.r, Math.max(b.r + 6, b.y));
    }
  }

  // animation loop: only while visible. With reduced motion there is no ambient drift or exhaling,
  // but the pointer and the window still work.
  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    let last = performance.now();
    let sample = 0;
    let breath = 0;
    const loop = (now: number) => {
      const dt = Math.min(3, (now - last) / 16.7);
      last = now;
      step(dt, !reduce);
      paint();
      if (!reduce) {
        breath += dt * 16.7;
        if (breath > (openRef.current ? 1500 : 850)) {
          breath = 0;
          spawn();
        }
      }
      sample += dt * 16.7;
      if (sample > 250) {
        sample = 0;
        const alive = bubbles.current.filter((b) => b.alive && b.fade === 1);
        const near = alive.filter((b) => Math.hypot(b.x - SENSE.x, b.y - SENSE.y) < SENSE.r).length;
        const value = Math.round(420 + near * 46 + alive.length * 9);
        setPpm(value);
        setHistory((h) => [...h.slice(1), value]);
        setVented(ventedRef.current);
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduce]);

  const level = ppmLevel(ppm);
  const tone = toneVar[level];

  // sparkline: 400–2000 ppm
  const sy = (v: number) => 44 - ((Math.min(2000, Math.max(400, v)) - 400) / 1600) * 40;
  const line = history.map((v, i) => `${i ? "L" : "M"}${((i / (HISTORY - 1)) * 160).toFixed(1)} ${sy(v).toFixed(1)}`).join("");

  return (
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-2.5 font-mono text-[11px] text-muted">
        <span>{co2Lab.header}</span>
        <span className="tabular-nums">
          {co2Lab.vented}: <span className="text-ink">{vented}</span>
        </span>
      </div>

      <div className="grid md:grid-cols-[1fr_15rem]">
        {/* AR camera view */}
        <div
          ref={boxRef}
          className="relative aspect-video cursor-crosshair touch-none select-none overflow-hidden md:border-r md:border-line"
          onPointerMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            pointer.current = { x: (e.clientX - r.left) / scale.current, y: (e.clientY - r.top) / scale.current };
          }}
          onPointerLeave={() => (pointer.current = null)}
          onPointerUp={(e) => e.pointerType !== "mouse" && (pointer.current = null)}
          role="img"
          aria-label={co2Lab.ariaLabel}
        >
          <Room open={open} />
          {/* stale-air haze around the person, stronger when the reading is high */}
          <div
            aria-hidden="true"
            className="absolute rounded-full transition-opacity duration-700"
            style={{
              left: `${((SENSE.x - 150) / W) * 100}%`,
              top: `${((SENSE.y - 150) / H) * 100}%`,
              width: `${(300 / W) * 100}%`,
              height: `${(300 / H) * 100}%`,
              background: "radial-gradient(closest-side, color-mix(in srgb, var(--color-err) 18%, transparent), transparent)",
              opacity: Math.min(1, Math.max(0, (ppm - 600) / 900)),
            }}
          />
          {Array.from({ length: MAX }, (_, i) => (
            <div
              key={i}
              ref={(el) => {
                els.current[i] = el;
              }}
              aria-hidden="true"
              className="co2-bubble absolute left-0 top-0 flex items-center justify-center rounded-full border font-mono will-change-transform"
              style={{ opacity: 0 }}
            >
              <span className="co2-label">CO₂</span>
            </div>
          ))}

          {/* AR HUD */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-3">
            {["left-0 top-0 border-l-2 border-t-2", "right-0 top-0 border-r-2 border-t-2", "bottom-0 left-0 border-b-2 border-l-2", "bottom-0 right-0 border-b-2 border-r-2"].map((c) => (
              <span key={c} className={`absolute size-4 border-ink/35 ${c}`} />
            ))}
            <span className="absolute left-6 top-1 flex items-center gap-1.5 font-mono text-[10px] text-ink/70">
              <span className="size-1.5 animate-pulse rounded-full bg-err" /> {co2Lab.ar}
            </span>
          </div>
          <p className="pointer-events-none absolute bottom-4 left-6 font-mono text-[10.5px] text-muted">{co2Lab.hint}</p>
        </div>

        {/* wrist sensor read-out */}
        <div className="flex flex-col gap-4 border-t border-line p-4 md:border-t-0">
          <p className="label-mono">{co2Lab.sensor}</p>
          <div>
            <p className="font-mono text-[11px] text-muted">{co2Lab.near}</p>
            <p className="font-display text-5xl tabular-nums" style={{ color: tone }}>
              {ppm}
              <span className="ml-1 font-mono text-xs text-muted">ppm</span>
            </p>
            <p className="mt-1 font-mono text-[11px]" aria-live="polite" style={{ color: tone }}>
              ● {co2Lab.levels[level]}
            </p>
          </div>
          <svg viewBox="0 0 160 48" className="w-full" aria-hidden="true">
            <line x1="0" x2="160" y1={sy(1000)} y2={sy(1000)} stroke="var(--color-err)" strokeOpacity="0.4" strokeDasharray="3 3" />
            <text x="2" y={sy(1000) - 3} textAnchor="start" fontSize="7" className="font-mono" fill="var(--color-muted)">
              {co2Lab.threshold}
            </text>
            <path d={line} fill="none" stroke={tone} strokeWidth="1.6" strokeLinejoin="round" />
          </svg>
          <button
            type="button"
            aria-pressed={open}
            onClick={() => setOpen((o) => !o)}
            className={`mt-auto rounded-full border px-3.5 py-2 font-mono text-xs transition-colors ${
              open ? "border-res bg-res text-paper hover:bg-res/90" : "border-res/50 text-res hover:bg-res/8"
            }`}
          >
            {open ? co2Lab.closeWindow : co2Lab.openWindow}
          </button>
          <p className="text-[12.5px] leading-snug text-muted">{co2Lab.caption}</p>
        </div>
      </div>
    </div>
  );
}
