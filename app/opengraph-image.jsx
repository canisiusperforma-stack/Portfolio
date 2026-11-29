import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "MAMIZARA Henri Canisius — Ingénierie de l'intelligence. Déployer l'avenir.";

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
          padding: 80,
          background: "#05070D",
          color: "#F8FAFC",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -120,
            top: -120,
            width: 520,
            height: 520,
            borderRadius: 260,
            background: "rgba(59,130,246,0.25)",
            filter: "blur(80px)",
          }}
        />
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 54,
              height: 54,
              borderRadius: 14,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "linear-gradient(135deg, #3B82F6, #00E5FF, #8B5CF6)",
              fontSize: 18,
              fontWeight: 700,
            }}
          >
            HCM
          </div>
          <div style={{ fontSize: 22, letterSpacing: 2, color: "#94A3B8" }}>
            MAMIZARA HENRI CANISIUS
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", marginTop: 70 }}>
          <div style={{ display: "flex", fontSize: 78, fontWeight: 700, lineHeight: 1.05 }}>
            Ingénierie de
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 78,
              fontWeight: 700,
              lineHeight: 1.05,
              color: "#00E5FF",
            }}
          >
            l&apos;intelligence.
          </div>
          <div style={{ display: "flex", fontSize: 42, marginTop: 18, color: "#94A3B8" }}>
            Déployer l&apos;avenir.
          </div>
        </div>

        <div style={{ display: "flex", marginTop: 60, fontSize: 22, color: "#64748B" }}>
          Ingénieur MLOps · Machine Learning · Développeur IA
        </div>
      </div>
    ),
    size,
  );
}
