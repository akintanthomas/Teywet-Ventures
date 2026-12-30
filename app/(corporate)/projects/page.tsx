import type { Metadata } from "next";
import { ProjectPortfolio } from "@/components/corporate/project-portfolio";
import { IndustrialImage } from "@/components/ui/EngineeringVisuals";

export const metadata: Metadata = {
  title: "Projects & Portfolio",
  description:
    "Explore TEYWET VENTURES engineering, fabrication, CAD, and construction project profiles.",
};

export default function ProjectsPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy text-white">
        <IndustrialImage
          scene="engineering"
          className="absolute inset-0"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy/65" />
        <div
          aria-hidden="true"
          className="blueprint-grid absolute inset-0 opacity-60"
        />
        <div className="relative mx-auto max-w-7xl px-6 py-14 sm:px-10 lg:px-12 lg:py-20">
          <p className="text-sm font-bold uppercase tracking-authority text-amber">
            Projects &amp; portfolio
          </p>
          <h1 className="mt-4 max-w-4xl font-heading text-3xl font-bold uppercase leading-tight tracking-authority sm:text-4xl lg:text-5xl">
            Technical scope. Coordinated delivery.
          </h1>
          <p className="mt-5 max-w-3xl leading-7 text-slate-300">
            Review illustrative project profiles across structural
            fabrication, CAD engineering, and civil construction.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 py-12 sm:px-10 lg:px-12 lg:py-16">
        <div className="mb-7 rounded border border-amber/40 bg-amber/10 p-4 text-sm leading-6 text-steel">
          <strong className="text-navy">Portfolio content note:</strong> These
          are illustrative examples, not claims of completed client projects.
          Replace them with verified project information approved for
          publication before presenting them as actual case studies.
        </div>
        <ProjectPortfolio />
      </section>
    </>
  );
}
