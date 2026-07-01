import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

// Default social-share card generated at build time (no external image asset).
export const alt = `${site.name} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          background: "linear-gradient(135deg, #059669 0%, #047857 100%)",
          padding: "80px",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 64, display: "flex", alignItems: "center", gap: 20 }}>
          <span style={{ fontSize: 88 }}>🍳</span>
          <span style={{ fontWeight: 800 }}>{site.name}</span>
        </div>
        <div style={{ fontSize: 52, fontWeight: 700, marginTop: 24, lineHeight: 1.2, maxWidth: 900 }}>
          Free Cooking, Kitchen &amp; Nutrition Tools
        </div>
        <div style={{ fontSize: 30, marginTop: 24, opacity: 0.9, maxWidth: 880 }}>
          30 fast, accurate calculators for recipes, baking and healthy eating.
        </div>
      </div>
    ),
    { ...size }
  );
}
