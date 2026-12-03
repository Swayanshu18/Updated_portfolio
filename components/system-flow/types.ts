/**
 * Config schema for <SystemFlow>. Every project diagram is one FlowConfig object
 * (see content/content.ts). Coordinates are in SVG user units of the given viewBox.
 */

export type NodeKind =
  | "client"
  | "user"
  | "service"
  | "auth"
  | "cache"
  | "db"
  | "llm"
  | "queue"
  | "tool"
  | "external"
  | "agent"
  | "validator"
  | "model"
  | "sensor"
  | "vr"
  | "search"
  | "doc"
  | "git"
  | "alert"
  | "image"
  | "chart"
  | "mic"
  | "gear";

export type PacketKind = "request" | "response" | "error";

export interface Pt {
  x: number;
  y: number;
}

export interface FlowNode {
  id: string;
  label: string;
  sub?: string;
  /** shorter subtitle for small screens (falls back to `sub`) */
  subMobile?: string;
  kind: NodeKind;
  /** optional brand logo (path under /public, e.g. "/logos/redis.svg"); replaces the glyph */
  logo?: string;
  /** centre position on desktop */
  at: Pt;
  /** centre position on small screens (falls back to `at`) */
  atMobile?: Pt;
}

export interface FlowEdge {
  id: string;
  from: string;
  to: string;
  /** optional elbow points between the two node centres (desktop) */
  via?: Pt[];
  /** optional elbow points on small screens */
  viaMobile?: Pt[];
}

/** one packet travelling along one edge */
export interface Hop {
  edge: string;
  kind?: PacketKind; // default "request"
  /** travel from edge.to back to edge.from (responses) */
  reverse?: boolean;
}

/**
 * Log line syntax: plain text is neutral, a leading "!" marks an error line,
 * a leading "~" marks a success/response line. Example: "! [auth] 401 token revoked".
 */
export type LogLine = string;

export interface FlowStep {
  /** packets that travel in parallel during this step */
  hops?: Hop[];
  /** log lines printed when the packets arrive */
  log?: LogLine[];
  /** simulated latency added to the request clock (shown as +N ms in the log) */
  ms?: number;
  /** nodes to light up from this step until the run ends */
  highlight?: string[];
  /** node that turns red for the rest of the run */
  fail?: string;
  /** node that turns green for the rest of the run */
  pass?: string;
  /** status pill shown in the diagram header */
  status?: { code: string; tone: "ok" | "err" | "neutral" };
  /** extra real-time wait after the step, in ms */
  hold?: number;
  /** signal for the project's custom visual (gauge, leaf, …), read with useCue() */
  cue?: string;
}

export interface TriggerInteraction {
  kind: "trigger";
  /** button label before activation, e.g. "Revoke token" */
  label: string;
  /** button label once active, which resets back to the default sequence */
  resetLabel: string;
  /** sequence that runs (and keeps looping) once triggered */
  sequence: string;
  /** log lines printed the moment the button is pressed */
  onTrigger?: LogLine[];
  onReset?: LogLine[];
  hint?: string;
}

export interface ChipsInteraction {
  kind: "chips";
  label: string;
  options: { id: string; label: string; sequence: string }[];
}

export type FlowInteraction = TriggerInteraction | ChipsInteraction;

export interface FlowConfig {
  id: string;
  /** short mono label in the diagram header, e.g. "mcp-gateway" */
  title: string;
  /** full text alternative for screen readers */
  ariaLabel: string;
  size: { w: number; h: number };
  sizeMobile: { w: number; h: number };
  nodes: FlowNode[];
  edges: FlowEdge[];
  sequences: Record<string, FlowStep[]>;
  defaultSequence: string;
  interaction?: FlowInteraction;
}
