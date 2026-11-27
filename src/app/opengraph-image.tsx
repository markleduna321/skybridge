import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#ffffff",
          color: "#0f295c",
          borderTop: "12px solid #d4af37",
        }}
      >
        <div style={{ fontSize: 28, color: "#1d4ed8", letterSpacing: 4 }}>
          SKYBRIDGE BUSINESS SOLUTIONS
        </div>
        <div
          style={{
            marginTop: 32,
            maxWidth: 900,
            fontSize: 72,
            fontWeight: 700,
            lineHeight: 1.08,
          }}
        >
          Build and run your Philippine operations with one partner.
        </div>
        <div style={{ marginTop: 28, fontSize: 28, color: "#334155" }}>
          People · Technology · Local operations
        </div>
      </div>
    ),
    size,
  );
}
