import type { CSSProperties } from "react";

type BrandEmblemProps = {
  size?: number;
};

export function TeywetEmblem({
  size = 48,
  crest = false,
}: BrandEmblemProps & { crest?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 64"
      width={size}
      height={size}
      fill="none"
      style={{ flexShrink: 0 } satisfies CSSProperties}
    >
      <path
        d="M32 2.5 57.5 16v32L32 61.5 6.5 48V16L32 2.5Z"
        fill="#0F172A"
        stroke="#1E293B"
        strokeWidth="2"
      />
      {crest ? (
        <path
          d="M32 2.5 57.5 16v32L32 61.5 6.5 48V16L32 2.5Z"
          stroke="#F59E0B"
          strokeWidth="1.5"
        />
      ) : null}
      <path
        d="M32 8.5 52 19v26L32 55.5 12 45V19L32 8.5Z"
        stroke="#64748B"
        strokeWidth="1.5"
      />
      <path
        d="M18 20h28v6H35v24h-6V26H18v-6Z"
        fill="#F8FAFC"
      />
      <path
        d="m40.5 32 8-8m-8 0h8v8"
        stroke="#F59E0B"
        strokeLinecap="square"
        strokeLinejoin="miter"
        strokeWidth="3"
      />
      <path
        d="M20 46h24"
        stroke="#F59E0B"
        strokeWidth="2"
      />
    </svg>
  );
}

type TeywetLogoProps = BrandEmblemProps & {
  variant?: "light" | "dark";
  tagline?: string;
  className?: string;
};

export function TeywetLogo({
  size = 48,
  variant = "dark",
  tagline,
  className,
}: TeywetLogoProps) {
  const nameColor = variant === "light" ? "text-white" : "text-navy";

  return (
    <span className={`inline-flex items-center gap-2.5 ${className ?? ""}`}>
      <TeywetEmblem size={size} />
      <span className="min-w-0">
        <span
          className={`block font-heading text-sm font-extrabold uppercase leading-tight tracking-authority sm:text-base ${nameColor}`}
        >
          TEYWET
        </span>
        <span className="block font-heading text-[0.7rem] font-extrabold uppercase leading-tight tracking-[0.2em] text-[#F59E0B]">
          VENTURES
        </span>
        {tagline ? (
          <span
            className={`mt-1 block max-w-56 text-[10px] font-medium leading-4 ${
              variant === "light" ? "text-slate-300" : "text-slate-500"
            }`}
          >
            {tagline}
          </span>
        ) : null}
      </span>
    </span>
  );
}

type TetaLogoProps = BrandEmblemProps & {
  variant?: "light" | "dark";
  className?: string;
};

export function TetaLogo({
  size = 52,
  variant = "dark",
  className,
}: TetaLogoProps) {
  const nameColor = variant === "light" ? "text-white" : "text-navy";
  const descriptorColor =
    variant === "light" ? "text-slate-300" : "text-slate-600";

  return (
    <span className={`inline-flex min-w-0 items-center gap-3 ${className ?? ""}`}>
      <TeywetEmblem size={size} crest />
      <span className="min-w-0">
        <span
          className={`block font-heading text-xl font-extrabold uppercase leading-none tracking-[0.12em] sm:text-2xl ${nameColor}`}
        >
          TETA
        </span>
        <span
          className={`mt-1 block max-w-64 text-[9px] font-bold uppercase leading-4 tracking-[0.1em] sm:text-[10px] ${descriptorColor}`}
        >
          Teywet Engineering &amp; Technical Academy
        </span>
      </span>
    </span>
  );
}
