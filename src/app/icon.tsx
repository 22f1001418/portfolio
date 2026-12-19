import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** The K. mark from the top-left of the site. */
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "50%",
          background: "#0d1730",
          color: "#faf7f1",
          fontSize: 38,
          fontWeight: 700,
        }}
      >
        K
        <div
          style={{
            width: 9,
            height: 9,
            marginLeft: 2,
            marginTop: 18,
            borderRadius: "50%",
            background: "#ff8f1f",
          }}
        />
      </div>
    ),
    size,
  );
}
