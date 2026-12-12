import { ImageResponse } from "next/og";

export const alt = "Url.Krtvs | UGC, Reels & AI Video Editor";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 80,
        background: "#0e0e0e",
        color: "#f2f2f0",
      }}
    >
      <div
        style={{
          fontSize: 120,
          fontWeight: 900,
          lineHeight: 1,
          textTransform: "uppercase",
        }}
      >
        Url.Krtvs
      </div>
      <div style={{ fontSize: 42, marginTop: 28, color: "#ff4d2e" }}>
        UGC · Reels · AI Video Editor
      </div>
    </div>,
    size,
  );
}
