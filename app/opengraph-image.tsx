import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Cortes Belverde — Barbearia na Amora";
export const size = { width: 1200, height: 630 };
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
          justifyContent: "space-between",
          padding: "76px",
          background: "#25292d",
          color: "#f3f3ef",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 24, letterSpacing: 8, color: "#cbf26d" }}>
          AMORA · PORTUGAL
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 112, fontWeight: 800, lineHeight: 0.95, letterSpacing: -8 }}>
            CORTES
          </div>
          <div style={{ display: "flex", fontSize: 112, fontWeight: 800, lineHeight: 0.95, letterSpacing: -8 }}>
            BELVERDE<span style={{ color: "#cbf26d" }}>.</span>
          </div>
          <div style={{ marginTop: 32, fontSize: 28, color: "#c5cbc6" }}>
            Barbearia · Cabelo e barba
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 20, color: "#c5cbc6" }}>
          <span>Praceta Gladíolos, 6 · 2845-486 Amora</span>
          <span style={{ color: "#cbf26d" }}>MARCAÇÕES POR WHATSAPP</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
