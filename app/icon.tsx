import { ImageResponse } from "next/og";
import { TeywetEmblem } from "@/components/ui/BrandLogos";

export function generateImageMetadata() {
  return [32, 64].map((size) => ({
    id: String(size),
    size: { width: size, height: size },
    contentType: "image/png",
  }));
}

export default function Icon({ id }: { id: string }) {
  const size = Number(id);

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
      <TeywetEmblem size={size} />
    </div>,
    { width: size, height: size },
  );
}
