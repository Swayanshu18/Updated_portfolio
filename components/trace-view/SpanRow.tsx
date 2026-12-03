import { SERVICE_COLOR, TREE_W, type Row } from "./model";

/** left column: indented span name with chevron, service dot and org */
export function SpanRow({
  row,
  collapsed,
  critical,
  onToggle,
}: {
  row: Row;
  collapsed: boolean;
  critical: boolean;
  onToggle: () => void;
}) {
  const { span, depth, hasChildren } = row;
  return (
    <div
      className="relative flex shrink-0 items-center gap-2 border-r border-line pr-3"
      style={{ width: TREE_W, paddingLeft: 12 + depth * 14 }}
    >
      {Array.from({ length: depth }, (_, l) => (
        <span key={l} aria-hidden="true" className="absolute inset-y-0 w-px bg-line-strong/60" style={{ left: 20 + l * 14 }} />
      ))}
      {hasChildren ? (
        <span
          aria-hidden="true"
          onClick={(e) => {
            e.stopPropagation();
            onToggle();
          }}
          className="relative grid size-4 shrink-0 place-items-center rounded text-muted hover:bg-line hover:text-ink"
        >
          <svg viewBox="0 0 10 10" className={`size-2.5 transition-transform ${collapsed ? "" : "rotate-90"}`}>
            <path d="M3 1.5 6.5 5 3 8.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </span>
      ) : (
        <span aria-hidden="true" className="size-4 shrink-0" />
      )}
      <span
        aria-hidden="true"
        className="size-2 shrink-0 rounded-full"
        style={{
          background: SERVICE_COLOR[span.service],
          boxShadow: critical ? `0 0 0 3px color-mix(in srgb, ${SERVICE_COLOR[span.service]} 22%, transparent)` : undefined,
        }}
      />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[13px] leading-tight">{span.name}</span>
        <span className="mt-0.5 block truncate font-mono text-[10.5px] leading-tight text-muted">{span.shortOrg ?? span.org}</span>
      </span>
    </div>
  );
}
