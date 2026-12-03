"use client";

import { useEffect, useState } from "react";

/** light "paper" by default; optional dark "terminal" mode, remembered per browser */
export function ThemeToggle() {
  const [terminal, setTerminal] = useState(false);

  useEffect(() => {
    setTerminal(document.documentElement.dataset.theme === "terminal");
  }, []);

  const toggle = () => {
    const next = !terminal;
    setTerminal(next);
    if (next) document.documentElement.dataset.theme = "terminal";
    else delete document.documentElement.dataset.theme;
    try {
      localStorage.setItem("theme", next ? "terminal" : "paper");
    } catch {}
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={terminal}
      className="rounded-full border border-line-strong px-3 py-1 font-mono text-[11px] text-muted transition-colors hover:border-ink/40 hover:text-ink"
    >
      {terminal ? "◐ paper" : "◑ terminal"}
    </button>
  );
}

