import Link from "next/link";
import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  CadBlueprintHeroGraphic,
  IndustrialImage,
  type IndustrialScene,
} from "@/components/ui/EngineeringVisuals";

type DepartmentIconName =
  | "design"
  | "fabrication"
  | "consultancy"
  | "construction"
  | "training";

const standards = [
  "COREN-Aligned Engineering Standards",
  "ASME/AWS Coded Welding Practices",
  "End-to-End CAD & Structural Design",
  "Accredited Technical Workforce Training",
];

const departments: {
  title: string;
  description: string;
  icon: DepartmentIconName;
  href: string;
}[] = [
  {
    title: "Engineering Design & AutoCAD",
    description:
      "CAD drafting, 3D modelling, structural detailing, and coordinated technical documentation.",
    icon: "design",
    href: "/departments/engineering-design-autocad",
  },
  {
    title: "Welding & Metal Fabrication",
    description:
      "Industrial fabrication, welding execution, and fit-for-purpose metalwork for project requirements.",
    icon: "fabrication",
    href: "/departments/welding-metal-fabrication",
  },
  {
    title: "Engineering Consultancy",
    description:
      "Technical advisory, engineering reviews, planning, and project support from concept through delivery.",
    icon: "consultancy",
    href: "/departments/engineering-consultancy",
  },
  {
    title: "Building & Construction",
    description:
      "Coordinated civil and building construction services with attention to quality, safety, and delivery.",
    icon: "construction",
    href: "/departments/building-construction",
  },
  {
    title: "Technical & Vocational Training",
    description:
      "Practical skills development and structured technical learning through the TETA Academy.",
    icon: "training",
    href: "/teta",
  },
];

const departmentScenes: Record<DepartmentIconName, IndustrialScene> = {
  design: "cad",
  fabrication: "welding",
  consultancy: "engineering",
  construction: "construction",
  training: "academy",
};

const portfolioFocus = [
  {
    code: "01",
    title: "Structural fabrication",
    detail: "Welding, fabrication, and engineered metalwork",
  },
  {
    code: "02",
    title: "Engineering design",
    detail: "CAD, structural design, and technical consultancy",
  },
  {
    code: "03",
    title: "Civil & building works",
    detail: "Construction planning and coordinated site delivery",
  },
];

function DepartmentIcon({ name }: { name: DepartmentIconName }) {
  const paths: Record<DepartmentIconName, ReactNode> = {
    design: (
      <>
        <path d="M4 20 20 4M5 5h5M5 5v5M19 19h-5m5 0v-5M8 16l8-8" />
        <circle cx="8" cy="16" r="2" />
      </>
    ),
    fabrication: (
      <>
        <path d="M4 20 9 15l3 3 8-8M14 4h6v6M4 4l5 5M4 4v5h5" />
        <path d="m13 13 2 2m-5 0 2 2" />
      </>
    ),
    consultancy: (
      <>
        <path d="M4 19h16M6 16l4-5 3 2 5-7" />
        <path d="M14 6h4v4M6 5h3M6 8h2" />
      </>
    ),
    construction: (
      <>
        <path d="M4 20V9l8-5 8 5v11M4 10h16M8 20v-6h8v6" />
        <path d="M12 4v6M7 10v3m10-3v3" />
      </>
    ),
    training: (
      <>
        <path d="m3 8 9-5 9 5-9 5-9-5Z" />
        <path d="M7 11v5c3 3 7 3 10 0v-5M21 8v7" />
      </>
    ),
  };

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-7 w-7"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.6"
    >
      {paths[name]}
    </svg>
  );
}

export default function CorporateHomePage() {
  return (
    <>
      <section
        id="about"
        className="relative isolate overflow-hidden bg-navy text-white"
      >
        <IndustrialImage
          scene="welding"
          className="absolute inset-0"
          sizes="100vw"
          priority
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-navy/85 via-navy/90 to-navy lg:bg-gradient-to-r lg:from-navy lg:via-navy/90 lg:to-navy/60"
        />
        <div aria-hidden="true" className="blueprint-grid absolute inset-0" />
        <div
          aria-hidden="true"
          className="absolute -right-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-amber/10 blur-3xl"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-6 py-20 sm:px-10 sm:py-24 lg:grid-cols-[1.25fr_0.75fr] lg:px-12 lg:py-28">
          <div className="max-w-3xl">
            <Badge className="border-amber/40 bg-amber/10 text-amber">
              DESIGNS | ENGINEERING | TRAINING | WELDING &amp; FABRICATION
            </Badge>
            <h1 className="mt-7 text-4xl uppercase leading-[1.12] tracking-authority sm:text-5xl lg:text-6xl">
              Precision Engineering, Heavy Fabrication &amp; Technical
              Excellence.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
              Delivering industrial-grade engineering consultancy, structural
              fabrication, civil construction, and certified technical
              training across Nigeria, Africa, and beyond.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Button href="/quote">Request Engineering Quote</Button>
              <Button href="/teta" variant="outline">
                Explore TETA Academy
              </Button>
            </div>
            <p className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
              Nigeria <span className="px-2 text-amber">/</span> Africa{" "}
              <span className="px-2 text-amber">/</span> International Markets
            </p>
          </div>
          <div className="w-full lg:min-w-0">
            <CadBlueprintHeroGraphic />
          </div>
        </div>
      </section>

      <section
        aria-labelledby="standards-heading"
        className="border-b border-slate-200 bg-white"
      >
        <div className="mx-auto max-w-7xl px-6 py-9 sm:px-10 lg:px-12">
          <h2
            id="standards-heading"
            className="mb-6 text-center text-xs font-bold uppercase tracking-[0.2em] text-slate-500"
          >
            Standards-led. Workforce-focused. Delivery-driven.
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
            {standards.map((standard, index) => (
              <li
                key={standard}
                className={`flex min-h-16 items-center gap-3 text-sm font-bold leading-6 text-steel sm:px-5 lg:px-6 ${
                  index > 0 ? "lg:border-l lg:border-slate-200" : ""
                }`}
              >
                <span className="h-2 w-2 shrink-0 rotate-45 bg-amber" />
                {standard}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="capabilities"
        aria-labelledby="departments-heading"
        className="bg-surface"
      >
        <div className="mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-12 lg:py-24">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-authority text-amber-700">
              Engineering departments
            </p>
            <h2
              id="departments-heading"
              className="mt-4 text-3xl uppercase tracking-authority text-navy sm:text-4xl"
            >
              Integrated capability. Disciplined execution.
            </h2>
            <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg">
              Specialist teams coordinate across design, fabrication,
              consultancy, construction, and workforce development to support
              demanding project environments.
            </p>
          </div>
          <div className="mt-11 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {departments.map((department, index) => (
              <Card
                key={department.title}
                className="group flex h-full flex-col overflow-hidden rounded-md border-slate-200 p-0 transition duration-200 hover:-translate-y-1 hover:border-amber/70 hover:shadow-lg"
              >
                <div className="relative h-44 overflow-hidden bg-navy">
                  <IndustrialImage
                    scene={departmentScenes[department.icon]}
                    className="absolute inset-0"
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    alt={`${department.title} industrial work`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/20 to-navy/10" />
                  <span className="absolute bottom-4 left-5 right-5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-amber">
                    TEV / {department.icon}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded bg-navy text-amber transition-colors group-hover:bg-amber group-hover:text-navy">
                      <DepartmentIcon name={department.icon} />
                    </span>
                    <span className="font-mono text-xs font-semibold tracking-widest text-slate-400">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-6 font-heading text-lg font-bold uppercase leading-snug tracking-wide text-navy">
                    {department.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">
                    {department.description}
                  </p>
                  <Link
                    href={department.href}
                    className="mt-6 inline-flex items-center gap-2 self-start text-sm font-bold text-navy transition-colors hover:text-amber-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber"
                  >
                    {department.icon === "training"
                      ? "Explore TETA"
                      : "View Capabilities"}
                    <span
                      aria-hidden="true"
                      className="transition-transform group-hover:translate-x-1"
                    >
                      -&gt;
                    </span>
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="teta-heading"
        className="overflow-hidden bg-steel text-white"
      >
        <div className="mx-auto grid max-w-7xl lg:grid-cols-2">
          <div className="relative isolate overflow-hidden px-6 py-16 sm:px-10 sm:py-20 lg:px-12 lg:py-24">
            <IndustrialImage
              scene="academy"
              className="absolute inset-0"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/90 to-steel/80" />
            <div
              aria-hidden="true"
              className="blueprint-grid absolute inset-0 opacity-60"
            />
            <div className="relative">
              <p className="text-sm font-bold uppercase tracking-authority text-amber">
                Technical workforce development
              </p>
              <h2
                id="teta-heading"
                className="mt-4 font-heading text-3xl font-bold uppercase leading-tight tracking-authority sm:text-4xl"
              >
                TEYWET Engineering &amp; Technical Academy{" "}
                <span className="text-amber">(TETA)</span>
              </h2>
              <p className="mt-5 max-w-xl leading-7 text-slate-200">
                TETA connects practical workshop experience with structured
                digital learning to prepare a capable, safety-conscious
                technical workforce.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button href="/teta">Explore TETA Academy</Button>
                <Button href="/teta/login" variant="outline">
                  Student Portal Login
                </Button>
              </div>
            </div>
          </div>
          <div className="relative grid content-center gap-4 overflow-hidden bg-amber p-6 text-navy sm:p-10 lg:p-12">
            <div
              aria-hidden="true"
              className="blueprint-grid absolute inset-0 opacity-30 mix-blend-multiply"
            />
            <div className="relative mb-2">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-navy/70">
                Academy pathways
              </p>
              <h3 className="mt-2 font-heading text-xl font-bold uppercase tracking-wide">
                Practical skills. Structured learning.
              </h3>
            </div>
            {[
              {
                label: "Workshop",
                text: "Hands-on technical and vocational training",
              },
              {
                label: "Online LMS",
                text: "Flexible theory modules and digital learning",
              },
              {
                label: "Certifications",
                text: "Industrial certification pathways",
              },
              {
                label: "Admissions",
                text: "Upcoming cohort admissions announcements",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="relative flex items-start gap-4 border-t border-navy/20 pt-4"
              >
                <span className="min-w-24 font-mono text-xs font-bold uppercase tracking-wider">
                  {item.label}
                </span>
                <p className="text-sm font-medium leading-6">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="projects"
        aria-labelledby="projects-heading"
        className="bg-white"
      >
        <div className="mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-12 lg:py-24">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-authority text-amber-700">
                Featured projects preview
              </p>
              <h2
                id="projects-heading"
                className="mt-4 text-3xl uppercase tracking-authority text-navy sm:text-4xl"
              >
                Built around real project demands.
              </h2>
              <p className="mt-4 leading-7 text-slate-600">
                Project profiles across engineering design, fabrication, and
                construction will be presented here as they are approved for
                publication.
              </p>
            </div>
            <Link
              href="/quote"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-navy transition-colors hover:text-amber-700"
            >
              Discuss your project <span aria-hidden="true">-&gt;</span>
            </Link>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {portfolioFocus.map((item) => (
              <article
                key={item.code}
                className="relative min-h-52 overflow-hidden rounded-md bg-navy p-6 text-white"
              >
                <div
                  aria-hidden="true"
                  className="blueprint-grid absolute inset-0 opacity-50"
                />
                <div className="relative flex h-full min-h-40 flex-col justify-between">
                  <span className="font-mono text-sm font-bold tracking-widest text-amber">
                    / {item.code}
                  </span>
                  <div>
                    <h3 className="font-heading text-lg font-bold uppercase tracking-wide">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-slate-300">
                      {item.detail}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-7 px-6 py-14 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:px-12 lg:py-16">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-authority text-amber">
              Corporate enquiries
            </p>
            <h2 className="mt-3 font-heading text-2xl font-bold uppercase tracking-authority sm:text-3xl">
              Bring your engineering brief to our team.
            </h2>
            <p className="mt-3 leading-7 text-slate-300">
              Share your requirements for design, fabrication, consultancy,
              construction, or technical training.
            </p>
          </div>
          <Button href="/quote">Request Engineering Quote</Button>
        </div>
      </section>
    </>
  );
}
