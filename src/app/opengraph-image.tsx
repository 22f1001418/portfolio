import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name} — Data Scientist & Storyteller`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Link preview: India blue, the K. mark, the name, and a ball in the corner. */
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
          padding: "72px 80px",
          background: "radial-gradient(circle at 80% 20%, #1f6fe5 0%, #0b3a8e 45%, #0d1730 100%)",
          color: "#faf7f1",
          position: "relative",
        }}
      >
        {/* Cricket ball icon (Lucide Lab), large and faint */}
        <svg
          width="520"
          height="520"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#ff8f1f"
          strokeWidth="1.2"
          strokeLinecap="round"
          style={{ position: "absolute", right: -90, top: -60, opacity: 0.22 }}
        >
          <path d="M5 8L3.6 6.6M8 11l1 1m3 3l1 1m3 3l1.4 1.4" />
          <circle cx="12" cy="12" r="10" />
          <path d="M8 5L6.6 3.6M11 8l1 1m3 3l1 1m4.4 4.4L19 16" />
        </svg>

        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 76,
              height: 76,
              borderRadius: "50%",
              background: "#faf7f1",
              color: "#0d1730",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 42,
              fontWeight: 700,
            }}
          >
            K
            <div
              style={{
                width: 10,
                height: 10,
                marginLeft: 3,
                marginTop: 20,
                borderRadius: "50%",
                background: "#ff8f1f",
              }}
            />
          </div>
          <div style={{ fontSize: 26, opacity: 0.75, display: "flex" }}>{site.location}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -3, lineHeight: 1, display: "flex" }}>
            {site.name}
            <span style={{ color: "#ff8f1f" }}>.</span>
          </div>
          <div style={{ marginTop: 24, fontSize: 36, opacity: 0.85, display: "flex" }}>
            Data Scientist & Storyteller
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 24 }}>
          <div style={{ width: 64, height: 6, borderRadius: 3, background: "#ff8f1f" }} />
          <div style={{ display: "flex", opacity: 0.8 }}>
            Machine learning · Teaching · Sports analytics
          </div>
        </div>
      </div>
    ),
    size,
  );
}
