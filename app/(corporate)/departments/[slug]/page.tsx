import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  CadBlueprintHeroGraphic,
  IndustrialImage,
  WeldingJointSchematic,
  type IndustrialScene,
} from "@/components/ui/EngineeringVisuals";
import {
  departments,
  getDepartmentBySlug,
} from "@/lib/departmentsData";

const departmentScenes: Record<
  (typeof departments)[number]["slug"],
  IndustrialScene
> = {
  "engineering-design-autocad": "cad",
  "welding-metal-fabrication": "welding",
  "engineering-consultancy": "engineering",
  "building-construction": "construction",
};

type DepartmentPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return departments.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: DepartmentPageProps): Promise<Metadata> {
  const { slug } = await params;
  const department = getDepartmentBySlug(slug);

  if (!department) {
    return { title: "Department Not Found" };
  }

  return {
    title: department.name,
    description: department.summary,
  };
}

export default async function DepartmentPage({ params }: DepartmentPageProps) {
  const { slug } = await params;
  const department = getDepartmentBySlug(slug);

  if (!department) {
    notFound();
  }

  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy text-white">
        <IndustrialImage
          scene={departmentScenes[department.slug]}
          className="absolute inset-0"
          sizes="100vw"
          priority
          alt={`${department.name} work in an industrial environment`}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy/65" />
        <div
          aria-hidden="true"
          className="blueprint-grid absolute inset-0 opacity-70"
        />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-6 py-16 sm:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:px-12 lg:py-24">
          <div>
            <Badge className="border-amber/40 bg-amber/10 text-amber">
              Engineering Department
            </Badge>
            <h1 className="mt-6 max-w-4xl text-3xl uppercase leading-tight tracking-authority sm:text-4xl lg:text-5xl">
              {department.name}
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">
              {department.summary}
            </p>
            <Button
              href={`/quote?department=${department.slug}`}
              className="mt-8"
            >
              Request Department Quote
            </Button>
          </div>
          {department.slug === "welding-metal-fabrication" ? (
            <WeldingJointSchematic className="w-full" />
          ) : department.slug === "engineering-design-autocad" ? (
            <CadBlueprintHeroGraphic className="w-full" />
          ) : null}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:px-12 lg:py-20">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <Card className="p-6 sm:p-8">
            <p className="text-sm font-bold uppercase tracking-authority text-amber-700">
              Department capabilities
            </p>
            <h2 className="mt-3 font-heading text-2xl font-bold uppercase tracking-authority text-navy">
              Technical Scope of Services
            </h2>
            <ul className="mt-6 space-y-4">
              {department.services.map((service) => (
                <li
                  key={service}
                  className="flex items-start gap-3 text-sm leading-6 text-slate-700"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-2 w-2 shrink-0 rotate-45 bg-amber-500"
                  />
                  {service}
                </li>
              ))}
            </ul>
          </Card>

          <Card className="p-6 sm:p-8">
            <p className="text-sm font-bold uppercase tracking-authority text-amber-700">
              Delivery framework
            </p>
            <h2 className="mt-3 font-heading text-2xl font-bold uppercase tracking-authority text-navy">
              Quality &amp; HSE Compliance
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              Work is planned against the approved scope, applicable
              regulations, and agreed project requirements. Quality controls
              and Health, Safety &amp; Environment measures are defined for the
              work and monitored through delivery.
            </p>
            <ul className="mt-5 space-y-4">
              <li className="border-l-2 border-amber pl-4">
                <h3 className="text-sm font-bold text-navy">Quality</h3>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  Scope and specification review, controlled technical
                  documents, inspection points, and traceable quality records.
                </p>
              </li>
              <li className="border-l-2 border-amber pl-4">
                <h3 className="text-sm font-bold text-navy">Health &amp; Safety</h3>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  Task risk assessments, safe work methods, workforce
                  briefings, and appropriate personal protective equipment.
                </p>
              </li>
              <li className="border-l-2 border-amber pl-4">
                <h3 className="text-sm font-bold text-navy">Environment</h3>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  Site controls and responsible handling of materials and
                  waste in line with project and regulatory requirements.
                </p>
              </li>
            </ul>
          </Card>
        </div>

        <Card className="mt-8 bg-surface p-6 sm:p-8">
          <div className="grid gap-7 md:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-sm font-bold uppercase tracking-authority text-amber-700">
                Technical resources
              </p>
              <h2 className="mt-3 font-heading text-2xl font-bold uppercase tracking-authority text-navy">
                Industry Standards &amp; Software/Equipment Used
              </h2>
            </div>
            <div className="grid gap-7 sm:grid-cols-2">
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wide text-steel">
                  Standards &amp; codes
                </h3>
                <ul className="mt-3 space-y-2">
                  {department.standards.map((standard) => (
                    <li
                      key={standard}
                      className="text-sm leading-6 text-slate-600"
                    >
                      {standard}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wide text-steel">
                  Software &amp; equipment
                </h3>
                <ul className="mt-3 space-y-2">
                  {department.softwareEquipment.map((item) => (
                    <li
                      key={item}
                      className="text-sm leading-6 text-slate-600"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <p className="mt-6 border-t border-slate-200 pt-4 text-xs leading-5 text-slate-500">
            Applicable standards, procedures, software, and equipment are
            confirmed against the project jurisdiction, approved scope, and
            client requirements.
          </p>
        </Card>

        <div className="mt-10 flex flex-col gap-5 rounded-md bg-steel p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <h2 className="font-heading text-xl font-bold uppercase tracking-authority">
              Have a project requirement?
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              Send our team the scope and timeline for a department-specific
              enquiry.
            </p>
          </div>
          <Button
            href={`/quote?department=${department.slug}`}
            className="shrink-0"
          >
            Request Department Quote
          </Button>
        </div>
      </section>
    </>
  );
}
