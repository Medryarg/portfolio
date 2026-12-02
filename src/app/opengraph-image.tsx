import { ImageResponse } from "next/og";
import { personal } from "@/data/personal";

export const alt = `${personal.name} — ${personal.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "linear-gradient(135deg,#0B1220 0%,#17263D 100%)", color: "#F4F6FA" }}>
        <div style={{ fontSize: 28, color: "#4F8CFF", letterSpacing: 6, textTransform: "uppercase" }}>Portfolio</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1.05 }}>{personal.name}</div>
          <div style={{ fontSize: 34, color: "#929BAC", marginTop: 20 }}>{personal.title}</div>
        </div>
      </div>
    ),
    size
  );
}
