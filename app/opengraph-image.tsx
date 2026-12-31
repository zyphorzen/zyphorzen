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
          padding: "56px 64px",
          backgroundColor: "#F2EFE7",
          color: "#141412",
          fontFamily: "sans-serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Masthead */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingBottom: 24,
            borderBottom: "1px solid rgba(20,20,18,0.18)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                width: 38,
                height: 38,
                backgroundColor: "#141412",
                color: "#F2EFE7",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 22,
                fontWeight: 600,
              }}
            >
              Z
            </div>
            <div
              style={{
                fontSize: 16,
                letterSpacing: "0.2em",
                fontWeight: 600,
              }}
            >
              ZYPHORZEN
            </div>
          </div>
          <div
            style={{
              fontSize: 13,
              letterSpacing: "0.16em",
              color: "#6F6B61",
            }}
          >
            PORTFOLIO — 2026
          </div>
        </div>

        {/* Statement */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 13,
              letterSpacing: "0.18em",
              color: "#B93A12",
            }}
          >
            FULLSTACK DEVELOPER &amp; SOFTWARE ENGINEER
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 86,
              lineHeight: 0.96,
              fontWeight: 600,
              letterSpacing: "-0.04em",
            }}
          >
            <span>Muhammad Syamsu</span>
            <span>
              Niam<span style={{ color: "#B93A12" }}>.</span>
            </span>
          </div>
          <div
            style={{
              fontSize: 21,
              color: "#6F6B61",
              letterSpacing: "-0.01em",
              maxWidth: 760,
            }}
          >
            Building web platforms, backend systems, and games with curiosity
            and precision.
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: 22,
            borderTop: "1px solid rgba(20,20,18,0.18)",
            fontSize: 16,
            color: "#6F6B61",
          }}
        >
          <span>zyphorzen@gmail.com</span>
          <span>github.com/zyphorzen</span>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div
              style={{
                width: 9,
                height: 9,
                borderRadius: 9999,
                backgroundColor: "#B93A12",
              }}
            />
            <span style={{ color: "#141412" }}>Open to opportunities</span>
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
