import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const size = {
  width: 256,
  height: 256,
};

export const contentType = "image/png";

const frauncesSemiBold = await readFile(
  join(process.cwd(), "src/assets/fonts/Fraunces-SemiBold.ttf"),
);

export default async function Icon() {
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
          borderRadius: 37,
          color: "#f3eee3",
          fontFamily: "Fraunces",
          fontSize: 128,
          fontWeight: 600,
          letterSpacing: "-0.036em",
        }}
      >
        PW
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "Fraunces",
          data: frauncesSemiBold,
          style: "normal",
          weight: 600,
        },
      ],
    },
  );
}
