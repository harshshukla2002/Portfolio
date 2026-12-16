import { ImageResponse } from "next/og";

export const alt = "Harsh Shukla — React Native / Software Engineer";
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
          background: "#E9E6DC",
          color: "#16160F",
          padding: "80px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            fontSize: 30,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#6F6F63",
          }}
        >
          <div
            style={{
              width: 20,
              height: 20,
              borderRadius: 999,
              background: "#B6E53A",
            }}
          />
          React Native · Software Engineer
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 92, fontWeight: 700, lineHeight: 1.05 }}>
            Harsh Shukla
          </div>
          <div style={{ display: "flex", marginTop: 24, fontSize: 40 }}>
            <span>Building production-grade&nbsp;</span>
            <span
              style={{
                background: "#C6F24E",
                padding: "0 14px",
                borderRadius: 12,
              }}
            >
              mobile apps
            </span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 28,
            color: "#6F6F63",
          }}
        >
          <span>2.5+ years · EV-tech · Aviation · Fitness</span>
          <span>harshshukla2002in.vercel.app</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
