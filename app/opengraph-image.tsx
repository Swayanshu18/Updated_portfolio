import { ImageResponse } from "next/og";
import { site, trace } from "@/content/content";

export const dynamic = "force-static";
export const alt = `${site.name}: ${site.tagline.replace(/\*/g, "")}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Open Graph card, rendered once at build time */
export default function OpengraphImage() {
  const spans = trace.spans;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#F3EEE4",
          backgroundImage: "radial-gradient(#CFC4B0 1.2px, transparent 1.4px)",
          backgroundSize: "26px 26px",
          color: "#1C1A17",
          fontFamily: "serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, fontFamily: "monospace", color: "#6B655C" }}>
          <span style={{ display: "flex" }}>
            <span style={{ color: "#E8590C", marginRight: 12 }}>{trace.method}</span>
            {trace.path}
          </span>
          <span style={{ color: "#2F7D5B" }}>200 OK · {trace.totalMs} ms</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 108, letterSpacing: -2, lineHeight: 1 }}>{site.name}</div>
          <div style={{ fontSize: 50, marginTop: 18, color: "#3a3631", fontStyle: "italic" }}>
            {site.tagline.replace(/\*/g, "")}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {spans.map((s) => (
            <div key={s.id} style={{ display: "flex", alignItems: "center", fontFamily: "monospace", fontSize: 16, color: "#6B655C" }}>
              <span style={{ width: 120 }}>{s.name}</span>
              <div style={{ display: "flex", position: "relative", width: 900, height: 8, background: "#E2DACB", borderRadius: 4 }}>
                <div
                  style={{
                    position: "absolute",
                    left: (s.start / trace.totalMs) * 900,
                    width: Math.max(14, ((s.end - s.start) / trace.totalMs) * 900),
                    height: 8,
                    borderRadius: 4,
                    background: s.id === "response" ? "#2F7D5B" : s.id === "agent" ? "#E8590C" : "#1C1A17",
                    opacity: s.id === "client" ? 0.35 : 0.85,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
