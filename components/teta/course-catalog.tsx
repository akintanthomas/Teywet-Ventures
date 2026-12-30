"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { EMAIL } from "@/lib/contactInfo";

const categories = [
  "All",
  "CAD & Design",
  "Welding & Fabrication",
  "Construction & Safety",
] as const;

type CourseCategory = (typeof categories)[number];
type Course = {
  title: string;
  category: Exclude<CourseCategory, "All">;
  duration: string;
  mode: "Hybrid" | "On-Site";
  tuitionNgn: string;
  tuitionUsd: string;
  certification: string;
  syllabus: string[];
};

const courses: Course[] = [
  {
    title: "Professional AutoCAD & 3D Industrial Design",
    category: "CAD & Design",
    duration: "10 weeks",
    mode: "Hybrid",
    tuitionNgn: "NGN 450,000",
    tuitionUsd: "USD 300",
    certification: "TETA Professional Certificate - Level 2",
    syllabus: [
      "Technical drawing standards and 2D drafting",
      "AutoCAD workflows, layers, and documentation",
      "3D industrial modelling and design visualisation",
      "Project drawing set and review",
    ],
  },
  {
    title: "Certified Structural & Pipe Welding (SMAW/TIG/MIG)",
    category: "Welding & Fabrication",
    duration: "12 weeks",
    mode: "On-Site",
    tuitionNgn: "NGN 850,000",
    tuitionUsd: "USD 570",
    certification: "TETA Welding Skills Certificate - Level 2",
    syllabus: [
      "Workshop safety and welding fundamentals",
      "SMAW, TIG/GTAW, and MIG/GMAW process familiarisation",
      "Structural joints, pipe fit-up, and supervised practice",
      "Inspection awareness and practical skills assessment",
    ],
  },
  {
    title: "Engineering Project Management & Site Supervision",
    category: "Construction & Safety",
    duration: "8 weeks",
    mode: "Hybrid",
    tuitionNgn: "NGN 400,000",
    tuitionUsd: "USD 270",
    certification: "TETA Technical Certificate - Level 2",
    syllabus: [
      "Project scope, work breakdown, and planning",
      "Schedule, resource, and progress monitoring",
      "Site coordination and construction supervision",
      "Quality, HSE, and project reporting",
    ],
  },
  {
    title: "Industrial HSE & Quality Control",
    category: "Construction & Safety",
    duration: "6 weeks",
    mode: "Hybrid",
    tuitionNgn: "NGN 300,000",
    tuitionUsd: "USD 200",
    certification: "TETA Technical Certificate - Level 1",
    syllabus: [
      "Workplace hazard identification and risk control",
      "Safe systems of work and incident reporting",
      "Quality assurance and inspection principles",
      "Practical HSE and quality improvement exercise",
    ],
  },
];

export function CourseCatalog() {
  const [activeCategory, setActiveCategory] =
    useState<CourseCategory>("All");
  const visibleCourses =
    activeCategory === "All"
      ? courses
      : courses.filter((course) => course.category === activeCategory);

  return (
    <>
      <div
        role="group"
        aria-label="Filter courses by category"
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
        className="mt-7 grid items-start gap-5 md:grid-cols-2"
      >
        {visibleCourses.map((course) => (
          <Card
            key={course.title}
            className="flex h-full flex-col rounded-md p-6 sm:p-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="rounded-full bg-amber/15 px-3 py-1 text-xs font-bold uppercase tracking-wide text-amber-800">
                {course.category}
              </span>
              <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                {course.mode}
              </span>
            </div>
            <h2 className="mt-5 font-heading text-xl font-bold uppercase leading-snug tracking-wide text-navy">
              {course.title}
            </h2>
            <dl className="mt-5 grid grid-cols-2 gap-4 border-y border-slate-200 py-4">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Duration
                </dt>
                <dd className="mt-1 text-sm font-semibold text-steel">
                  {course.duration}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Mode
                </dt>
                <dd className="mt-1 text-sm font-semibold text-steel">
                  {course.mode}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Indicative tuition
                </dt>
                <dd className="mt-1 text-sm font-semibold text-steel">
                  {course.tuitionNgn} <span className="text-slate-400">/</span>{" "}
                  {course.tuitionUsd}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Certification level
                </dt>
                <dd className="mt-1 text-sm font-semibold leading-5 text-steel">
                  {course.certification}
                </dd>
              </div>
            </dl>

            <details className="group mt-5">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-center gap-2 rounded bg-navy px-4 py-3 text-center text-sm font-bold text-white transition-colors hover:bg-steel focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber">
                View Syllabus &amp; Apply
                <span
                  aria-hidden="true"
                  className="text-amber transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <div className="mt-4 rounded border border-slate-200 bg-surface p-4">
                <h3 className="text-xs font-bold uppercase tracking-wide text-navy">
                  Syllabus overview
                </h3>
                <ul className="mt-3 space-y-2">
                  {course.syllabus.map((module) => (
                    <li
                      key={module}
                      className="flex gap-2 text-sm leading-5 text-slate-600"
                    >
                      <span aria-hidden="true" className="text-amber-700">
                        -
                      </span>
                      {module}
                    </li>
                  ))}
                </ul>
                <a
                  href={`mailto:${EMAIL}?subject=${encodeURIComponent(`TETA course application: ${course.title}`)}`}
                  className="mt-4 inline-flex min-h-10 items-center justify-center rounded bg-amber px-4 py-2 text-sm font-bold text-navy transition-colors hover:bg-amber-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber"
                >
                  Enquire &amp; Apply
                </a>
              </div>
            </details>
          </Card>
        ))}
      </div>
    </>
  );
}
