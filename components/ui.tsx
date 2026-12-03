import { isPlaceholder, trace, type HopId } from "@/content/content";

/** renders `*italic*` segments as editorial italics */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*[^*]+\*)/g);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith("*") && p.endsWith("*") ? (
          <em key={i} className="italic">
            {p.slice(1, -1)}
          </em>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </>
  );
}

export function hopMs(hop: HopId) {
  return trace.spans.find((s) => s.id === hop)?.start ?? 0;
}

/** "+48 ms · AGENT" marker + editorial headline that opens each chapter */
export function HopHeader({ id, hop, title, kicker }: { id?: string; hop: HopId; title: string; kicker?: string }) {
  return (
    <header className="mb-10 sm:mb-14">
      <div className="mb-5 flex items-center gap-3 font-mono text-xs text-muted">
        <span className="text-req">+{hopMs(hop)} ms</span>
        <span aria-hidden="true">·</span>
        <span className="uppercase tracking-[0.12em]">{hop}</span>
        <span aria-hidden="true" className="h-px flex-1 bg-line-strong" />
      </div>
      <h2 id={id} className="font-display text-[2.6rem] sm:text-6xl">
        <Rich text={title} />
      </h2>
      {kicker && <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted">{kicker}</p>}
    </header>
  );
}

export function SmartLink({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  if (isPlaceholder(href)) {
    return (
      <span className={`cursor-not-allowed text-muted ${className}`} title="Link coming soon">
        {children} <span className="font-mono text-[10px]">(soon)</span>
      </span>
    );
  }
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      className={`underline decoration-line-strong underline-offset-4 transition-colors hover:text-req hover:decoration-req ${className}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}

export function Chip({ children }: { children: React.ReactNode }) {
  return (
    <li className="rounded-md border border-line-strong/80 bg-card/60 px-2 py-0.5 font-mono text-[11px] text-ink/80">
      {children}
    </li>
  );
}
