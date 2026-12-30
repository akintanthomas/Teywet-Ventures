"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import {
  FlangeBlueprint,
  IndustrialImage,
  type IndustrialScene,
} from "@/components/ui/EngineeringVisuals";

const categories = [
  "All",
  "Structural Fabrication",
  "CAD Engineering",
  "Civil Construction",
] as const;

type ProjectCategory = Exclude<(typeof categories)[number], "All">;

const caseStudies: {
  title: string;
  category: ProjectCategory;
  sector: string;
  location: string;
  visualLabel: string;
  imageAlt: string;
  scope: string;
  deliverables: string;
  scene: IndustrialScene;
  schematic?: boolean;
}[] = [
  {
    title: "Industrial Steelwork and Pipe Support Package",
    category: "Structural Fabrication",
    sector: "Manufacturing (illustrative)",
    location: "Not specified (illustrative profile)",
    visualLabel: "Structural steelwork / fabrication",
    imageAlt: "Illustrative structural steel fabrication work",
    scope:
      "Develop coordinated fabrication drawings and plan structural steelwork and pipe support assemblies for an industrial facility.",
    deliverables:
      "Illustrative drawing package, fabrication scope breakdown, inspection checkpoints, and handover documentation.",
    scene: "welding",
  },
  {
    title: "Industrial Piping & Process Area Fabrication",
    category: "Structural Fabrication",
    sector: "Oil & Gas (illustrative)",
    location: "Not specified (illustrative profile)",
    visualLabel: "Industrial piping / process systems",
    imageAlt: "Illustrative industrial process engineering work",
    scope:
      "Coordinate steel support detailing, piping interface requirements, welding process planning, and dimensional checks.",
    deliverables:
      "Illustrative steelwork details, fabrication and fit-up sequence, weld inspection records, and turnover pack.",
    scene: "engineering",
  },
  {
    title: "Plant Layout and 3D Design Coordination",
    category: "CAD Engineering",
    sector: "Manufacturing (illustrative)",
    location: "Not specified (illustrative profile)",
    visualLabel: "CAD drafting / design coordination",
    imageAlt: "Illustrative CAD engineering and drafting work",
    scope:
      "Prepare a coordinated 2D and 3D design package, with equipment layout, structural interfaces, and drawing revision control.",
    deliverables:
      "Illustrative CAD model, coordinated drawing set, design review register, and issued documentation package.",
    scene: "cad",
    schematic: true,
  },
  {
    title: "Commercial Facility and Site Works",
    category: "Civil Construction",
    sector: "Commercial (illustrative)",
    location: "Not specified (illustrative profile)",
    visualLabel: "Civil construction / site works",
    imageAlt: "Illustrative civil construction site work",
    scope:
      "Plan a commercial facility and associated civil works, with construction sequencing, site coordination, and quality checkpoints.",
    deliverables:
      "Illustrative construction scope, coordinated work plan, site supervision records, and quality/HSE handover checklist.",
    scene: "construction",
  },
];

export function ProjectPortfolio() {
  const [activeCategory, setActiveCategory] =
    useState<(typeof categories)[number]>("All");
  const visibleProjects =
    activeCategory === "All"
      ? caseStudies
      : caseStudies.filter((project) => project.category === activeCategory);

  return (
    <>
      <div
        role="group"
        aria-label="Filter portfolio case studies"
        className="flex flex-wrap gap-2"
      >
        {categories.map((category) => {
          const isActive = activeCategory === category;

          return (
            <button
              key={category}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveCategory(category)}
              className={`min-h-10 rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber ${
                isActive
                  ? "border-navy bg-navy text-white"
                  : "border-slate-300 bg-white text-slate-700 hover:border-amber hover:text-navy"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div
        aria-live="polite"
        className="mt-7 grid items-start gap-5 lg:grid-cols-2"
      >
        {visibleProjects.map((project, index) => (
          <Card
            key={project.title}
            className="overflow-hidden rounded-md border-slate-200 p-0"
          >
            <div className="group relative h-56 overflow-hidden bg-navy">
              <IndustrialImage
                scene={project.scene}
                className="absolute inset-0"
                sizes="(min-width: 1024px) 50vw, 100vw"
                alt={project.imageAlt}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/25 to-navy/10" />
              <div className="absolute inset-x-5 top-5 flex flex-wrap items-start justify-between gap-3">
                <span className="font-mono text-xs font-bold tracking-widest text-amber">
                  CASE STUDY / 0{index + 1}
                </span>
                <span className="rounded-full border border-white/30 bg-navy/70 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-white backdrop-blur-sm">
                  Illustrative sample
                </span>
              </div>
              <p className="absolute bottom-5 left-5 right-5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-slate-200">
                TEV / {project.visualLabel}
              </p>
            </div>
            <div className="p-6 sm:p-7">
              <h2 className="font-heading text-xl font-bold uppercase leading-snug tracking-wide text-navy">
                {project.title}
              </h2>
              <p className="mt-2 text-xs font-bold uppercase tracking-wide text-slate-500">
                {project.category}
              </p>
              <dl className="mt-5 grid gap-4 border-y border-slate-200 py-4 sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wide text-slate-500">
                    Client Sector
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-steel">
                    {project.sector}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wide text-slate-500">
                    Location
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-steel">
                    {project.location}
                  </dd>
                </div>
              </dl>
              {project.schematic ? (
                <div className="mt-5">
                  <FlangeBlueprint />
                </div>
              ) : null}
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wide text-navy">
                    Technical Scope
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {project.scope}
                  </p>
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wide text-navy">
                    Deliverables
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {project.deliverables}
                  </p>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </>
  );
}
