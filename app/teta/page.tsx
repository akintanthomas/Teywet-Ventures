import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { TetaNavigation } from "@/components/layout/teta-navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  IndustrialImage,
  TetaCertificatePreview,
  WeldingJointSchematic,
} from "@/components/ui/EngineeringVisuals";
import { ADDRESS_SHORT, GOOGLE_MAPS_URL } from "@/lib/contactInfo";

export const metadata: Metadata = {
  title: "Teywet Engineering & Technical Academy",
  description:
    "Hybrid technical training, online theory, and practical workshop learning for technicians and engineering teams across Nigeria and Africa.",
};

const audiences = [
  {
    title: "Aspiring technicians",
    description:
      "Build practical foundations and job-relevant technical confidence.",
  },
  {
    title: "Engineering graduates",
    description:
      "Extend academic knowledge with applied tools, methods, and practice.",
  },
  {
    title: "Corporate teams",
    description:
      "Upskill technical and operational teams around workforce needs.",
  },
];

export default function TetaPage() {
  return (
    <>
      <TetaNavigation />
      <main>
        <section className="relative isolate overflow-hidden bg-navy text-white">
          <IndustrialImage
            scene="academy"
            className="absolute inset-0"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy/65" />
          <div aria-hidden="true" className="blueprint-grid absolute inset-0" />
          <div
            aria-hidden="true"
            className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-amber/10 blur-3xl"
          />
          <div className="relative mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-12 lg:py-28">
            <Badge className="max-w-full whitespace-normal border-amber/40 bg-amber/10 text-left text-amber">
              TETA — Teywet Engineering &amp; Technical Academy (A Subsidiary of
              Teywet Ventures)
            </Badge>
            <div className="mt-8 grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-amber">
                  Technical education for industry
                </p>
                <h1 className="mt-4 max-w-4xl text-4xl uppercase leading-tight tracking-authority sm:text-5xl lg:text-6xl">
                  Train with purpose.
                  <span className="block text-amber">Work with confidence.</span>
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                  Practical, career-focused technical education for aspiring
                  technicians, engineering graduates, and corporate
                  upskilling teams across Nigeria and Africa.
                </p>
                <div className="mt-9 flex flex-wrap gap-4">
                  <Button href="/teta/courses">Explore Course Catalog</Button>
                  <Button href="/teta/verify" variant="outline">
                    Verify a Certificate
                  </Button>
                </div>
              </div>
              <div className="grid gap-4">
                <TetaCertificatePreview />
                <Card className="border-white/10 bg-navy/80 p-5 text-white shadow-xl backdrop-blur-sm">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber">
                    Learning that connects
                  </p>
                  <p className="mt-3 font-heading text-lg font-bold uppercase leading-relaxed tracking-wide">
                    Online theory. Workshop practice. Career-ready skills.
                  </p>
                  <p className="mt-3 border-t border-white/15 pt-3 text-sm leading-6 text-slate-300">
                    Flexible digital learning paired with supervised physical
                    practicals.
                  </p>
                </Card>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white">
          <div className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:px-12 lg:py-20">
            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-authority text-amber-700">
                Who we train
              </p>
              <h2 className="mt-4 text-3xl uppercase tracking-authority text-navy sm:text-4xl">
                Technical development for every career stage
              </h2>
            </div>
            <div className="mt-9 grid gap-5 md:grid-cols-3">
              {audiences.map((audience, index) => (
                <Card
                  key={audience.title}
                  className="border-slate-200 p-6 sm:p-7"
                >
                  <span className="font-mono text-sm font-bold tracking-widest text-amber-700">
                    0{index + 1}
                  </span>
                  <h3 className="mt-4 font-heading text-lg font-bold uppercase tracking-wide text-navy">
                    {audience.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {audience.description}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="training-model" className="bg-surface">
          <div className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:px-12 lg:py-24">
            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-authority text-amber-700">
                TETA training model
              </p>
              <h2 className="mt-4 text-3xl uppercase tracking-authority text-navy sm:text-4xl">
                Hybrid learning. Applied technical practice.
              </h2>
              <p className="mt-5 leading-7 text-slate-600">
                Build foundational understanding online, then bring that
                knowledge into focused practical sessions. Course structure and
                delivery schedules are confirmed with each cohort.
              </p>
            </div>
            <div className="mt-10 grid gap-5 lg:grid-cols-2">
              <Card className="relative overflow-hidden border-slate-200 p-7 sm:p-9">
                <div
                  aria-hidden="true"
                  className="absolute right-0 top-0 h-24 w-24 border-b border-l border-amber/30"
                />
                <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-amber-700">
                  Phase 01 / Online
                </p>
                <h3 className="mt-4 font-heading text-2xl font-bold uppercase tracking-wide text-navy">
                  Theory &amp; CAD Modules
                </h3>
                <p className="mt-4 leading-7 text-slate-600">
                  Learn concepts, technical theory, and digital design modules
                  through the online Learning Management System (LMS). Work
                  through course materials and prepare for guided practical
                  application.
                </p>
                <ul className="mt-6 space-y-3 text-sm font-medium text-steel">
                  <li>Structured online theory lessons</li>
                  <li>CAD and technical design modules</li>
                  <li>Self-paced review between instructor sessions</li>
                </ul>
              </Card>
              <Card className="relative overflow-hidden border-navy bg-navy p-7 text-white sm:p-9">
                <div
                  aria-hidden="true"
                  className="blueprint-grid absolute inset-0 opacity-60"
                />
                <div className="relative">
                  <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-amber">
                    Phase 02 / On-site
                  </p>
                  <h3 className="mt-4 font-heading text-2xl font-bold uppercase tracking-wide">
                    Intensive Workshop Practicals
                  </h3>
                  <p className="mt-4 leading-7 text-slate-300">
                    Apply the theory in supervised physical workshop sessions
                    focused on tools, processes, equipment, and safe working
                    practices.
                  </p>
                  <p className="mt-4 text-sm leading-6 text-slate-200">
                    TETA workshop campus: {ADDRESS_SHORT}.{" "}
                    <a
                      href={GOOGLE_MAPS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-amber underline underline-offset-2"
                    >
                      Get directions
                    </a>
                  </p>
                  <ul className="mt-6 space-y-3 text-sm font-medium text-slate-200">
                    <li>Hands-on equipment and process familiarisation</li>
                    <li>Instructor-led practical exercises</li>
                    <li>Applied HSE and quality awareness</li>
                  </ul>
                </div>
              </Card>
            </div>
            <div className="mt-10">
              <WeldingJointSchematic />
            </div>
            <div className="mt-9 flex flex-wrap items-center justify-between gap-5 rounded-md border border-slate-200 bg-white p-6">
              <div>
                <p className="font-heading text-lg font-bold uppercase tracking-wide text-navy">
                  Find a course that fits your goals
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  Review course formats, sample tuition, and syllabus outlines.
                </p>
              </div>
              <Button href="/teta/courses">Browse Courses</Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
