"use client";

import Image from "next/image";
import { useState } from "react";

export type IndustrialScene =
  | "engineering"
  | "welding"
  | "construction"
  | "cad"
  | "academy";

const industrialScenes: Record<
  IndustrialScene,
  { src: string; alt: string }
> = {
  engineering: {
    src: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=2000&q=85",
    alt: "Engineer reviewing technical work in an industrial setting",
  },
  welding: {
    src: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=2000&q=85",
    alt: "Welder joining steel with bright welding sparks",
  },
  construction: {
    src: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=2000&q=85",
    alt: "Construction crew working on an industrial site",
  },
  cad: {
    src: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=2000&q=85",
    alt: "Technical engineering work with precision equipment",
  },
  academy: {
    src: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=2000&q=85",
    alt: "Technical team learning in an industrial workshop",
  },
};

export function IndustrialImage({
  scene,
  className = "",
  sizes = "100vw",
  priority = false,
  alt,
}: {
  scene: IndustrialScene;
  className?: string;
  sizes?: string;
  priority?: boolean;
  alt?: string;
}) {
  const image = industrialScenes[scene];
  const [failedScene, setFailedScene] = useState<IndustrialScene | null>(null);

  return (
    <div
      className={className || "relative"}
      role="img"
      aria-label={alt ?? image.alt}
    >
      {failedScene === scene ? (
        <div
          aria-hidden="true"
          className="absolute inset-0 grid place-items-center overflow-hidden bg-[#0F172A]"
        >
          <div className="blueprint-grid absolute inset-0 opacity-80" />
          <svg
            viewBox="0 0 800 360"
            className="absolute inset-0 h-full w-full text-sky-400/40"
            fill="none"
          >
            <path
              d="m60 250 170-125 170 125 170-125 170 125M60 250h680M230 125v125m170-125v125m170-125v125"
              stroke="currentColor"
              strokeWidth="2"
            />
            <path
              d="m70 280 160 55 170-55 170 55 160-55"
              stroke="#F59E0B"
              strokeOpacity=".65"
              strokeWidth="2"
            />
          </svg>
          <span className="relative font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-slate-300">
            TEYWET / {scene}
          </span>
        </div>
      ) : (
        <Image
          src={image.src}
          alt=""
          fill
          priority={priority}
          sizes={sizes}
          onError={() => setFailedScene(scene)}
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      )}
    </div>
  );
}
