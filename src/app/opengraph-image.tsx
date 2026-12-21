import { ImageResponse } from "next/og";
import { site } from "@/config/site";

export const alt = `${site.name}. ${site.slogan}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: "#101216",
        color: "#F5F5F3",
      }}
    >
      <div style={{ display: "flex", fontSize: 220, letterSpacing: -8 }}>
        {site.name}
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        {Array.from({ length: 24 }, (_, hour) => (
          <div
            key={hour}
            style={{
              width: 36,
              height: 90,
              background: hour >= 10 && hour < 19 ? "#69717E" : "#B9F36A",
            }}
          />
        ))}
      </div>
      <div style={{ display: "flex", fontSize: 40 }}>{site.slogan}</div>
    </div>,
    size,
  );
}
