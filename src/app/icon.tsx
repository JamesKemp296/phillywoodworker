import { ImageResponse } from "next/og";

export const size = {
  width: 64,
  height: 64,
};

export const contentType = "image/png";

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
          background: "#2e3d2b",
          borderBottom: "8px solid #c48d3f",
          color: "#f3eee3",
          fontSize: 30,
          fontWeight: 600,
          letterSpacing: "-0.06em",
        }}
      >
        PW
      </div>
    ),
    { ...size },
  );
}
