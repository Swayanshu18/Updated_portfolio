import type { FlowConfig, FlowEdge, Pt } from "./types";

export interface Layout {
  mobile: boolean;
  w: number;
  h: number;
  nodeW: number;
  nodeH: number;
  pos: Record<string, Pt>;
}

export function layoutFor(config: FlowConfig, mobile: boolean): Layout {
  const pos: Record<string, Pt> = {};
  for (const n of config.nodes) pos[n.id] = mobile ? n.atMobile ?? n.at : n.at;
  const size = mobile ? config.sizeMobile : config.size;
  return {
    mobile,
    w: size.w,
    h: size.h,
    nodeW: mobile ? 170 : 196,
    nodeH: mobile ? 52 : 58,
    pos,
  };
}

/** ordered points of an edge, centre to centre, through any elbows */
export function edgePoints(edge: FlowEdge, layout: Layout): Pt[] {
  // desktop elbows don't make sense in the mobile layout, so mobile uses viaMobile or a straight line
  const via = (layout.mobile ? edge.viaMobile : edge.via) ?? [];
  return [layout.pos[edge.from], ...via, layout.pos[edge.to]];
}

export function toPath(points: Pt[]) {
  return points.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ");
}

export function polyLength(points: Pt[]) {
  let len = 0;
  for (let i = 1; i < points.length; i++) {
    len += Math.hypot(points[i].x - points[i - 1].x, points[i].y - points[i - 1].y);
  }
  return len;
}

/** keyframes for a packet travelling along a polyline at constant speed */
export function keyframes(points: Pt[]) {
  const total = polyLength(points) || 1;
  const times: number[] = [0];
  let acc = 0;
  for (let i = 1; i < points.length; i++) {
    acc += Math.hypot(points[i].x - points[i - 1].x, points[i].y - points[i - 1].y);
    times.push(acc / total);
  }
  return { xs: points.map((p) => p.x), ys: points.map((p) => p.y), times, length: total };
}

/** travel time in seconds: calm, but longer edges take a little longer */
export function travelSeconds(length: number) {
  return Math.min(1.25, Math.max(0.5, 0.42 + length / 760));
}

/** shrink text so it fits a width (rough average glyph width per font) */
export function fitFont(text: string, available: number, max: number, glyph = 0.56) {
  return Math.min(max, available / Math.max(1, text.length * glyph));
}
