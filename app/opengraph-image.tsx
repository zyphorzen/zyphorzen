import { ImageResponse } from "next/og";

export const alt =
  "Zyphorzen — Muhammad Syamsu Niam, Fullstack Developer & Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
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
          backgroundColor: "#09090B",
          color: "#FAFAFA",
          fontFamily: "sans-serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Ambient light */}
        <div
          style={{
            position: "absolute",
            top: -220,
            right: -140,
            width: 720,
            height: 720,
            borderRadius: 9999,
            background:
              "radial-gradient(circle, rgba(139,92,246,0.30) 0%, rgba(139,92,246,0) 68%)",
          }}
        />

        {/* Top bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 13,
                border: "1px solid rgba(255,255,255,0.14)",
                backgroundColor: "rgba(255,255,255,0.04)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 24,
                fontWeight: 700,
              }}
            >
              Z
            </div>
            <div
              style={{
                fontSize: 22,
                letterSpacing: "0.24em",
                color: "#D4D4D8",
                fontWeight: 600,
              }}
            >
              ZYPHORZEN
            </div>
          </div>
          <div
            style={{
              fontSize: 16,
              letterSpacing: "0.22em",
              color: "#71717A",
            }}
          >
            PORTFOLIO — 2026
          </div>
        </div>

        {/* Headline */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 17,
              letterSpacing: "0.26em",
              color: "#A78BFA",
              marginBottom: 18,
            }}
          >
            HELLO, I&apos;M
          </div>
          <div
            style={{
              fontSize: 104,
              lineHeight: 0.98,
              fontWeight: 700,
              letterSpacing: "-0.045em",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>Muhammad</span>
            <span>
              Syamsu Niam<span style={{ color: "#A78BFA" }}>.</span>
            </span>
          </div>
          <div
            style={{
              marginTop: 26,
              fontSize: 27,
              color: "#A1A1AA",
              letterSpacing: "-0.01em",
            }}
          >
            Fullstack Developer &amp; Software Engineer
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.10)",
            paddingTop: 26,
            fontSize: 19,
            color: "#A1A1AA",
          }}
        >
          <span>zyphorzen@gmail.com</span>
          <span style={{ color: "#71717A" }}>github.com/zyphorzen</span>
          <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: 9999,
                backgroundColor: "#34D399",
                display: "flex",
              }}
            />
            <span style={{ color: "#D4D4D8" }}>Open to opportunities</span>
          </span>
        </div>
      </div>
    ),
    { ...size },
  );
}
