import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name} — ${site.role}`;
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
          background: "#faf9f6",
          padding: "72px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 24,
            color: "#5f6b6a",
          }}
        >
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: 999,
              background: "#2e7d5b",
            }}
          />
          {site.availability}
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 28,
          }}
        >
          <div
            style={{
              fontSize: 68,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              color: "#0f1412",
              maxWidth: 900,
            }}
          >
            I design complex enterprise products that people can actually use.
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 18,
              fontSize: 24,
              color: "#5f6b6a",
            }}
          >
            <span style={{ color: "#0f1412", fontWeight: 600 }}>
              {site.name}
            </span>
            <span style={{ color: "#c8cfcd" }}>/</span>
            <span>{site.disciplines}</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #e4e7e4",
            paddingTop: 28,
            fontSize: 22,
            color: "#5f6b6a",
          }}
        >
          <span>{site.email}</span>
          <span style={{ color: "#0b4f6c" }}>{site.url.replace("https://", "")}</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
