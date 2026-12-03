"use client";

import { motion } from "framer-motion";

export interface LogEntry {
  id: number;
  t: string;
  text: string;
  tone: "neutral" | "ok" | "err";
}

/** parses the "!" (error) / "~" (success) prefixes used in content.ts */
export function parseLine(line: string): { text: string; tone: LogEntry["tone"] } {
  if (line.startsWith("!")) return { text: line.slice(1).trim(), tone: "err" };
  if (line.startsWith("~")) return { text: line.slice(1).trim(), tone: "ok" };
  return { text: line, tone: "neutral" };
}

const toneClass = { neutral: "text-ink/80", ok: "text-res", err: "text-err" } as const;

export function LogConsole({ entries, label }: { entries: LogEntry[]; label: string }) {
  return (
    <div
      role="log"
      aria-live="off"
      aria-label={`${label} log output (illustrative)`}
      className="h-[10.5rem] overflow-hidden rounded-b-[13px] border-t border-line bg-paper-2/70 px-4 py-3 font-mono text-[11.5px] leading-[1.6] sm:text-xs"
    >
      <ul className="flex h-full flex-col justify-end">
          {entries.map((e) => {
            const m = e.text.match(/^(\[[^\]]+\])\s*(.*)$/);
            return (
              <motion.li
                key={e.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="flex gap-3 whitespace-nowrap"
              >
                <span className="w-12 shrink-0 text-right text-muted tabular-nums">{e.t}</span>
                <span className={`truncate ${toneClass[e.tone]}`}>
                  {m ? (
                    <>
                      <span className={e.tone === "neutral" ? "text-muted" : ""}>{m[1]}</span> {m[2]}
                    </>
                  ) : (
                    e.text
                  )}
                </span>
              </motion.li>
            );
          })}
      </ul>
    </div>
  );
}
