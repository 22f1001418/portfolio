import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0d1730",
          color: "#faf7f1",
          fontSize: 104,
          fontWeight: 700,
        }}
      >
        K
        <div
          style={{
            width: 22,
            height: 22,
            marginLeft: 6,
            marginTop: 48,
            borderRadius: "50%",
            background: "#ff8f1f",
          }}
        />
      </div>
    ),
    size,
  );
}
