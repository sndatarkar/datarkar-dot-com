import { ImageResponse } from "next/og";

import { site } from "@/lib/content";

export const alt = "Shubham Datarkar — Founder, Marketer & Copywriter";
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
          background: "#0F1111",
          color: "#F2F2F2",
          padding: "64px 72px",
          fontFamily: "sans-serif",
          border: "1px solid rgba(242,242,242,0.12)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 20,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#969ba6",
          }}
        >
          <span>{site.alias} · Portfolio</span>
          <span>{site.location}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              fontSize: 28,
              color: "#FE5100",
              marginBottom: 20,
              fontWeight: 700,
            }}
          >
            <span
              style={{
                width: 44,
                height: 4,
                background: "#FE5100",
                display: "flex",
              }}
            />
            {site.name}
          </div>
          <div
            style={{
              fontSize: 78,
              fontWeight: 700,
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>Build what you market.</span>
            <span>Market what you build.</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(242,242,242,0.14)",
            paddingTop: 24,
            fontSize: 22,
            color: "#969ba6",
          }}
        >
          <span>{site.role}</span>
          <span style={{ color: "#FE5100" }}>github.com/thekalamwala</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
