import { TetaLogo } from "@/components/ui/BrandLogos";

export { IndustrialImage } from "./IndustrialImage";
export type { IndustrialScene } from "./IndustrialImage";

export function CadBlueprintHeroGraphic({
  className = "",
}: {
  className?: string;
}) {
  return (
    <figure
      tabIndex={0}
      aria-label="Interactive CAD blueprint showing an isometric steel truss, flange detail, dimensions, and coordinate axes"
      className={`group relative overflow-hidden rounded-xl border border-sky-300/25 bg-[#0F172A] p-4 text-white shadow-2xl outline-none transition-colors focus-visible:border-amber sm:p-5 ${className}`}
    >
      <div
        aria-hidden="true"
        className="blueprint-grid blueprint-pulse absolute inset-0 opacity-70"
      />
      <div className="relative">
        <figcaption className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-sky-300">
              TEV / ENGINEERING SYSTEMS
            </p>
            <h2 className="mt-2 font-heading text-sm font-bold uppercase tracking-wide text-white sm:text-lg">
              Steel truss &amp; flange model
            </h2>
          </div>
          <span className="shrink-0 rounded border border-white/20 px-2 py-1 font-mono text-[9px] text-slate-300 sm:text-[10px]">
            CAD / REV 04
          </span>
        </figcaption>

        <svg
          aria-hidden="true"
          viewBox="0 0 640 400"
          className="mt-3 h-auto w-full"
          fill="none"
        >
          <g
            stroke="#38BDF8"
            strokeLinecap="square"
            strokeLinejoin="miter"
            strokeWidth="1.5"
            className="transition-colors duration-300 group-hover:stroke-sky-200 group-focus-visible:stroke-sky-200"
          >
            <path d="m52 123 135-58 136 58-136 58L52 123Z" />
            <path d="M52 123v111l135 61V181M323 123v111l-136 61" />
            <path d="m52 234 135-58 136 58-136 61-135-61Z" />
            <path d="m52 123 135 58 136-58M52 234l135-58 136 58" />
            <path d="m120 94 0 116m135-87v116m-169-39 67-77m-67 4 67 83m68-83 68 77m-68-77 68 4" />
          </g>
          <g
            stroke="#F59E0B"
            strokeWidth="2"
            className="transition-all duration-300 group-hover:stroke-amber-300 group-focus-visible:stroke-amber-300"
          >
            <path d="m52 123 135-58 136 58M52 234l135 61 136-61" />
            <path d="m86 210 67-77m68-87 68 77" />
          </g>
          <g fill="#F59E0B">
            <circle cx="52" cy="123" r="3.5" />
            <circle cx="187" cy="65" r="3.5" />
            <circle cx="323" cy="123" r="3.5" />
            <circle cx="52" cy="234" r="3.5" />
            <circle cx="187" cy="295" r="3.5" />
            <circle cx="323" cy="234" r="3.5" />
          </g>

          <g stroke="#38BDF8" strokeWidth="1">
            <path d="M72 268v35m232-35v35M89 296h199" />
            <path d="m89 296 8-4m-8 4 8 4m191-4-8-4m8 4-8 4" />
            <path d="M347 124h23m-23 110h23m-12-93v76" />
            <path d="m358 141-4 8m4-8 4 8m-4 56-4-8m4 8 4-8" />
            <path d="m62 110-14-18m130-37V39m142 72 16-16" />
          </g>
          <g
            fill="#BAE6FD"
            fontFamily="monospace"
            fontSize="10"
            letterSpacing="1"
          >
            <text x="188" y="316" textAnchor="middle">
              SPAN / 18 000 mm
            </text>
            <text x="376" y="182">
              CHORD / 2 400
            </text>
            <text x="48" y="83">
              NODE A
            </text>
            <text x="289" y="79">
              NODE C
            </text>
          </g>

          <g
            className="transition-transform duration-300 group-hover:translate-x-1 group-focus-visible:translate-x-1"
          >
            <circle cx="499" cy="157" r="57" stroke="#38BDF8" strokeWidth="1.5" />
            <circle cx="499" cy="157" r="39" stroke="#94A3B8" strokeWidth="1" />
            <circle cx="499" cy="157" r="16" stroke="#F59E0B" strokeWidth="2" />
            <g fill="#F59E0B">
              <circle cx="499" cy="110" r="4" />
              <circle cx="546" cy="157" r="4" />
              <circle cx="499" cy="204" r="4" />
              <circle cx="452" cy="157" r="4" />
              <circle cx="532" cy="124" r="4" />
              <circle cx="466" cy="190" r="4" />
              <circle cx="532" cy="190" r="4" />
              <circle cx="466" cy="124" r="4" />
            </g>
            <path d="M430 229h138m-8-5 8 5-8 5" stroke="#38BDF8" />
            <path d="M430 229v-8m138 8v-8" stroke="#38BDF8" />
            <text
              x="499"
              y="249"
              fill="#BAE6FD"
              fontFamily="monospace"
              fontSize="9"
              textAnchor="middle"
            >
              FLANGE / 8 × Ø 18
            </text>
          </g>

          <path
            d="m334 112 31-23h62"
            stroke="#F59E0B"
            strokeWidth="1"
            className="transition-all group-hover:stroke-amber-300"
          />
          <rect
            x="422"
            y="74"
            width="132"
            height="32"
            rx="3"
            fill="#1E293B"
            stroke="#F59E0B"
            strokeOpacity=".7"
          />
          <text
            x="488"
            y="94"
            fill="#FCD34D"
            fontFamily="monospace"
            fontSize="10"
            textAnchor="middle"
          >
            TOL. ±0.05mm
          </text>

          <g stroke="#F59E0B" strokeWidth="1.5">
            <path d="M72 356h47m-47 0 29-20m-29 20v-30" />
            <path d="m119 356-7-4m7 4-7 4m-31-20-1 7m1-7 6 5m-6 15 4-7m-4 7-4-7" />
          </g>
          <g
            fill="#FCD34D"
            fontFamily="monospace"
            fontSize="9"
            fontWeight="bold"
          >
            <text x="123" y="359">X</text>
            <text x="102" y="330">Y</text>
            <text x="61" y="321">Z</text>
          </g>
          <text
            x="600"
            y="358"
            fill="#94A3B8"
            fontFamily="monospace"
            fontSize="8"
            textAnchor="end"
          >
            UNITS / mm
          </text>
        </svg>

        <div className="flex items-center justify-between gap-3 border-t border-white/15 pt-3 font-mono text-[9px] uppercase tracking-widest text-slate-400">
          <span>Hover / focus to inspect dimensions</span>
          <span>ISO / DETAIL</span>
        </div>
      </div>
    </figure>
  );
}

export function WeldingJointSchematic({
  className = "",
}: {
  className?: string;
}) {
  return (
    <figure
      tabIndex={0}
      aria-label="Interactive cross-section of a multi-pass V-groove butt weld, with root, filler, cap, and heat-affected zone labels"
      className={`group relative overflow-hidden rounded-xl border border-sky-300/25 bg-[#0F172A] p-5 text-white shadow-xl outline-none transition-colors focus-visible:border-amber ${className}`}
    >
      <div
        aria-hidden="true"
        className="blueprint-grid absolute inset-0 opacity-60"
      />
      <div className="relative">
        <figcaption className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-sky-300">
              WPS / JOINT DETAIL
            </p>
            <h2 className="mt-2 font-heading text-base font-bold uppercase tracking-wide">
              Multi-pass V-groove butt weld
            </h2>
          </div>
          <span className="rounded border border-white/20 px-2 py-1 font-mono text-[10px] text-slate-300">
            SECTION A–A
          </span>
        </figcaption>

        <svg
          aria-hidden="true"
          viewBox="0 0 720 380"
          className="mt-4 h-auto w-full"
          fill="none"
        >
          <path
            d="M250 104H86v214h200l83-112-83-102h-36Zm220 0h164v214H434l-83-112 83-102h36Z"
            fill="#334155"
            fillOpacity=".8"
            stroke="#38BDF8"
            strokeWidth="2"
          />
          <path
            d="M250 104h36l83 102-83 112h-36l83-112-83-102Zm220 0h-36l-83 102 83 112h36l-83-112 83-102Z"
            fill="#F59E0B"
            fillOpacity=".12"
            stroke="#F59E0B"
            strokeDasharray="5 6"
            strokeWidth="1.5"
            className="transition-opacity group-hover:opacity-100"
          />
          <path
            d="M330 188q7-11 14 0t14 0v30q-7 11-14 0t-14 0v-30Z"
            fill="#F59E0B"
            stroke="#FCD34D"
            strokeWidth="2"
            className="transition-all group-hover:fill-amber-300"
          />
          <path
            d="M319 162q10-12 21 0t21 0q11-12 21 0l-18 25h-27l-18-25Zm0 67q10 12 21 0t21 0q11 12 21 0l-18-25h-27l-18 25Z"
            fill="#38BDF8"
            fillOpacity=".85"
            stroke="#BAE6FD"
            strokeWidth="1.5"
            className="transition-colors group-hover:fill-sky-300"
          />
          <path
            d="M307 151q12-15 24 0t24 0q12-15 24 0t24 0"
            stroke="#FCD34D"
            strokeLinecap="round"
            strokeWidth="5"
            className="transition-all group-hover:stroke-amber-300"
          />
          <path
            d="M320 151H139l-25-30M457 153l85-18 33-32M384 166l100 74h52v26M350 218l-140 42H126"
            stroke="#38BDF8"
            strokeWidth="1.2"
          />
          <g
            fill="#BAE6FD"
            fontFamily="monospace"
            fontSize="11"
            letterSpacing=".4"
          >
            <text x="36" y="95">CAP PASS</text>
            <text x="540" y="95">HEAT-AFFECTED</text>
            <text x="540" y="109">ZONE / HAZ</text>
            <text x="546" y="281">FILLER PASSES</text>
            <text x="20" y="267">ROOT PASS</text>
            <text x="360" y="350" textAnchor="middle">
              BASE MATERIAL / V-GROOVE PREPARATION
            </text>
          </g>
          <g fill="#F59E0B">
            <circle cx="320" cy="151" r="3" />
            <circle cx="457" cy="153" r="3" />
            <circle cx="384" cy="166" r="3" />
            <circle cx="350" cy="218" r="3" />
          </g>
          <path
            d="M305 302h110m-110-7v14m110-14v14"
            stroke="#94A3B8"
            strokeWidth="1"
          />
          <text
            x="360"
            y="322"
            fill="#94A3B8"
            fontFamily="monospace"
            fontSize="9"
            textAnchor="middle"
          >
            ROOT OPENING / PER APPROVED WPS
          </text>
        </svg>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-3 font-mono text-[9px] uppercase tracking-widest text-slate-400">
          <span>Hover / focus to inspect weld passes</span>
          <span className="flex items-center gap-2">
            <i aria-hidden="true" className="h-2 w-2 rounded-full bg-amber" />
            Weld metal
            <i aria-hidden="true" className="ml-2 h-2 w-2 rounded-full bg-sky-400" />
            Filler
          </span>
        </div>
      </div>
    </figure>
  );
}

export function StructuralTrussBlueprint({
  className = "",
}: {
  className?: string;
}) {
  return (
    <figure
      tabIndex={0}
      aria-label="Interactive isometric structural steel truss blueprint"
      className={`group relative overflow-hidden rounded-xl border border-white/15 bg-[#0F172A] p-5 text-white shadow-2xl outline-none transition-colors focus-visible:border-amber ${className}`}
    >
      <div
        aria-hidden="true"
        className="blueprint-grid absolute inset-0 opacity-60"
      />
      <div className="relative">
        <figcaption className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-amber">
              Structural / Isometric
            </p>
            <h2 className="mt-2 font-heading text-base font-bold uppercase tracking-wide text-white">
              Steel truss assembly
            </h2>
          </div>
          <span className="rounded border border-white/20 px-2 py-1 font-mono text-[10px] text-slate-300">
            S-04 / REV 02
          </span>
        </figcaption>

        <svg
          aria-hidden="true"
          viewBox="0 0 560 340"
          className="mt-2 w-full overflow-visible"
          fill="none"
        >
          <defs>
            <marker
              id="truss-arrow"
              markerWidth="7"
              markerHeight="7"
              refX="3.5"
              refY="3.5"
              orient="auto-start-reverse"
            >
              <path d="M0 0 7 3.5 0 7" fill="#F59E0B" />
            </marker>
          </defs>
          <g
            stroke="#94A3B8"
            strokeLinecap="square"
            strokeLinejoin="miter"
            strokeWidth="1.5"
          >
            <path d="m96 120 186-68 188 68-188 74L96 120Z" />
            <path d="m96 120v110l186 72V194M470 120v110l-188 72" />
            <path d="m96 230 186-74 188 74" />
            <path d="m96 120 186 74 188-74M96 230l186-74 188 74" />
            <path d="m189 86 0 108m186-74v108" />
            <path d="m143 212 92-95m-92 3 92 110m94-110 92 95m-92-95 92 3" />
          </g>
          <g
            className="transition-colors duration-300 group-hover:stroke-amber group-focus-visible:stroke-amber"
            stroke="#F59E0B"
            strokeWidth="2"
          >
            <path d="m96 120 186-68 188 68" />
            <path d="m96 230 186 72 188-72" />
            <path d="m143 212 92-95m94-1 92 96" />
          </g>
          <g fill="#F59E0B">
            <circle cx="96" cy="120" r="4" />
            <circle cx="282" cy="52" r="4" />
            <circle cx="470" cy="120" r="4" />
            <circle cx="96" cy="230" r="4" />
            <circle cx="282" cy="302" r="4" />
            <circle cx="470" cy="230" r="4" />
          </g>
          <g
            stroke="#F59E0B"
            strokeWidth="1"
            markerStart="url(#truss-arrow)"
            markerEnd="url(#truss-arrow)"
          >
            <path d="M96 266v28m374-64v36" />
            <path d="M116 290h330" />
          </g>
          <text
            x="282"
            y="316"
            fill="#CBD5E1"
            fontFamily="monospace"
            fontSize="11"
            textAnchor="middle"
          >
            SPAN / 18 000
          </text>
          <text
            x="405"
            y="144"
            fill="#CBD5E1"
            fontFamily="monospace"
            fontSize="10"
          >
            CHORD
          </text>
        </svg>

        <div className="flex items-center justify-between border-t border-white/15 pt-3 font-mono text-[9px] uppercase tracking-widest text-slate-400">
          <span>Hover / focus to inspect members</span>
          <span>TEV / ENG</span>
        </div>
      </div>
    </figure>
  );
}

export function FlangeBlueprint({
  className = "",
}: {
  className?: string;
}) {
  return (
    <figure
      tabIndex={0}
      aria-label="Interactive CAD flange blueprint with bolt-circle dimensions"
      className={`group relative overflow-hidden rounded-xl border border-slate-700 bg-[#0F172A] p-5 text-white outline-none transition-colors focus-visible:border-amber ${className}`}
    >
      <div
        aria-hidden="true"
        className="blueprint-grid absolute inset-0 opacity-60"
      />
      <div className="relative">
        <figcaption className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-amber">
              CAD / Component detail
            </p>
            <h3 className="mt-2 font-heading text-base font-bold uppercase tracking-wide">
              Weld-neck flange
            </h3>
          </div>
          <span className="rounded border border-white/20 px-2 py-1 font-mono text-[10px] text-slate-300">
            FL-08 / A3
          </span>
        </figcaption>

        <svg
          aria-hidden="true"
          viewBox="0 0 560 340"
          className="mt-2 w-full"
          fill="none"
        >
          <defs>
            <marker
              id="flange-arrow"
              markerWidth="7"
              markerHeight="7"
              refX="3.5"
              refY="3.5"
              orient="auto-start-reverse"
            >
              <path d="M0 0 7 3.5 0 7" fill="#F59E0B" />
            </marker>
          </defs>
          <g
            stroke="#94A3B8"
            strokeWidth="1"
            strokeDasharray="5 6"
            className="transition-colors group-hover:stroke-slate-300 group-focus-visible:stroke-slate-300"
          >
            <path d="M66 158h305M218 24v280" />
            <circle cx="218" cy="158" r="88" />
          </g>
          <g
            stroke="#CBD5E1"
            strokeWidth="2"
            className="transition-colors duration-300 group-hover:stroke-amber group-focus-visible:stroke-amber"
          >
            <circle cx="218" cy="158" r="116" />
            <circle cx="218" cy="158" r="78" />
            <circle cx="218" cy="158" r="40" />
          </g>
          <g
            fill="#0F172A"
            stroke="#F59E0B"
            strokeWidth="2"
            className="transition-colors duration-300 group-hover:fill-amber/20"
          >
            <circle cx="218" cy="70" r="10" />
            <circle cx="280" cy="96" r="10" />
            <circle cx="306" cy="158" r="10" />
            <circle cx="280" cy="220" r="10" />
            <circle cx="218" cy="246" r="10" />
            <circle cx="156" cy="220" r="10" />
            <circle cx="130" cy="158" r="10" />
            <circle cx="156" cy="96" r="10" />
          </g>
          <g
            stroke="#F59E0B"
            strokeWidth="1"
            markerStart="url(#flange-arrow)"
            markerEnd="url(#flange-arrow)"
          >
            <path d="M102 302h232" />
            <path d="M334 42v232" />
          </g>
          <g fill="#F8FAFC" fontFamily="monospace" fontSize="11">
            <text x="218" y="322" textAnchor="middle">
              Ø 220 / PCD
            </text>
            <text x="344" y="164">
              8 × Ø 18
            </text>
            <text x="354" y="258">
              TYP.
            </text>
          </g>
          <path
            d="M334 258h38l22-22"
            stroke="#F59E0B"
            strokeWidth="1"
            className="transition-transform group-hover:translate-x-1 group-focus-visible:translate-x-1"
          />
        </svg>

        <div className="flex items-center justify-between border-t border-white/15 pt-3 font-mono text-[9px] uppercase tracking-widest text-slate-400">
          <span>Hover / focus to inspect dimensions</span>
          <span>DIMENSIONS / mm</span>
        </div>
      </div>
    </figure>
  );
}

export function TetaCertificatePreview({
  className = "",
}: {
  className?: string;
}) {
  return (
    <article
      aria-label="Illustrative TETA graduate certificate preview"
      className={`rounded-xl border border-amber-300/70 bg-[#FFFDF7] p-4 text-navy shadow-2xl sm:p-6 ${className}`}
    >
      <div className="relative overflow-hidden border border-amber-300/80 p-4 sm:p-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2 border border-amber-200/80"
        />
        <div className="relative flex flex-wrap items-center justify-between gap-3">
          <TetaLogo size={42} variant="dark" />
          <div className="text-right">
            <p className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-amber-700">
              TETA / Digital credential
            </p>
            <p className="mt-1 rounded-full border border-amber-500/60 bg-amber-100 px-2 py-1 font-mono text-[8px] font-bold uppercase tracking-wider text-amber-900">
              Preview only
            </p>
          </div>
        </div>

        <div className="relative mt-5 border-y border-amber-200 py-4 text-center sm:py-5">
          <p className="font-mono text-[9px] font-bold uppercase tracking-[0.22em] text-amber-700">
            Teywet Engineering &amp; Technical Academy
          </p>
          <h2 className="mt-2 font-heading text-lg font-extrabold uppercase tracking-[0.1em] sm:text-xl">
            Certificate of completion
          </h2>
          <p className="mt-3 text-[10px] font-medium uppercase tracking-wide text-slate-500">
            Proudly presented to
          </p>
          <p className="mt-1 font-heading text-base font-bold text-navy sm:text-lg">
            Sample Graduate
          </p>
          <p className="mt-2 text-xs leading-5 text-slate-600">
            Professional AutoCAD &amp; 3D Industrial Design
          </p>
        </div>

        <div className="relative mt-4 grid grid-cols-[1fr_auto] items-end gap-3">
          <div className="flex items-end gap-3">
            <div>
              <p className="font-mono text-[9px] font-bold uppercase tracking-widest text-slate-500">
                Verification ID
              </p>
              <p className="mt-1 font-mono text-[10px] font-bold text-navy sm:text-xs">
                TETA-2026-0894
              </p>
            </div>
            <svg
              aria-hidden="true"
              viewBox="0 0 21 21"
              className="h-11 w-11 shrink-0 border border-slate-300 bg-white p-1"
            >
              <path
                fill="#0F172A"
                d="M1 1h7v7H1zm2 2v3h3V3zm10-2h7v7h-7zm2 2v3h3V3zM1 13h7v7H1zm2 2v3h3v-3zm9-4h3v3h-3zm4 0h2v2h-2zm-5 4h3v2h-3zm4 1h2v3h-2zm4-3h2v3h-2zm-8 5h2v2h-2zm5-9h2v2h-2z"
              />
            </svg>
          </div>
          <div className="flex flex-col items-center">
            <svg
              aria-hidden="true"
              viewBox="0 0 72 72"
              className="h-12 w-12 text-amber-700 sm:h-14 sm:w-14"
              fill="none"
            >
              <circle cx="36" cy="36" r="32" stroke="currentColor" />
              <circle cx="36" cy="36" r="27" stroke="currentColor" strokeDasharray="1 2" />
              <path d="m36 17 4.5 10 11 1-8.3 7.3 2.4 10.8L36 40.5l-9.6 5.6 2.4-10.8-8.3-7.3 11-1L36 17Z" fill="#F59E0B" fillOpacity=".18" stroke="currentColor" />
              <text
                x="36"
                y="37"
                fill="#0F172A"
                fontFamily="monospace"
                fontSize="7"
                fontWeight="bold"
                textAnchor="middle"
              >
                TETA
              </text>
            </svg>
            <span className="mt-1 text-center font-mono text-[7px] font-bold uppercase leading-3 tracking-wide text-slate-600">
              Authorized
              <br />
              Signatory
            </span>
          </div>
        </div>
      </div>
      <details className="group mt-3">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-1 text-xs font-bold text-slate-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber">
          Inspect credential preview
          <span
            aria-hidden="true"
            className="transition-transform group-open:rotate-180"
          >
            +
          </span>
        </summary>
        <p className="border-t border-slate-200 pt-3 text-xs leading-5 text-slate-500">
          Illustrative certificate artwork only. The QR-style mark and
          verification ID are samples, not a live credential. This is not an
          issued qualification or student record.
        </p>
      </details>
    </article>
  );
}
