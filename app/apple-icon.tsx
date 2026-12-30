import { ImageResponse } from "next/og";
import { TeywetEmblem } from "@/components/ui/BrandLogos";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#0F172A",
      }}
    >
      <TeywetEmblem size={160} />
    </div>,
    size,
  );
}
