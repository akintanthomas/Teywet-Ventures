import Link from "next/link";
import { Card } from "@/components/ui/card";
import {
  ADDRESS_SHORT,
  EMAIL,
  GOOGLE_MAPS_URL,
} from "@/lib/contactInfo";

const dashboardLinks = [
  { href: "#my-courses", label: "My Courses" },
  { href: "#workshop-schedule", label: "Workshop Schedule" },
  { href: "#assignments", label: "Assignments & CAD Submissions" },
  { href: "#certificates", label: "Certificates" },
  { href: "#tuition", label: "Tuition & Receipts" },
];

const courseId = "autocad-industrial-design";
const courseTitle = "Professional AutoCAD & 3D Industrial Design";

export default function TetaDashboardPage() {
  return (
    <main className="bg-surface">
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-7xl px-6 py-10 sm:px-10 lg:px-12 lg:py-14">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber">
            TETA Student Portal / Learning Dashboard
          </p>
          <h1 className="mt-3 font-heading text-3xl font-bold uppercase tracking-authority sm:text-4xl">
            Student Dashboard
          </h1>
          <p className="mt-3 text-sm text-slate-300">
            Course progress, practical sessions, and learning updates in one
            place.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-6 py-8 sm:px-10 lg:px-12 lg:py-12">
        <div
          role="note"
          className="mb-8 rounded border border-amber/40 bg-amber/10 p-4 text-sm leading-6 text-steel"
        >
          <strong className="text-navy">Demo dashboard:</strong> Progress,
          workshop details, and announcements below are sample content. Student
          accounts and saved records are not connected.
        </div>

        <section aria-labelledby="overview-heading">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700">
                Learning snapshot
              </p>
              <h2
                id="overview-heading"
                className="mt-2 font-heading text-2xl font-bold uppercase tracking-wide text-navy"
              >
                Progress Overview
              </h2>
            </div>
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Sample learner view
            </span>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            <Card className="p-5 sm:p-6">
              <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                Enrolled course completion
              </p>
              <h3 className="mt-3 font-heading text-lg font-bold uppercase leading-snug text-navy">
                {courseTitle}
              </h3>
              <div
                className="mt-5 h-2 overflow-hidden rounded-full bg-slate-100"
                role="progressbar"
                aria-label={`${courseTitle} completion`}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={68}
              >
                <div className="h-full w-[68%] rounded-full bg-amber" />
              </div>
              <p className="mt-2 text-sm font-bold text-navy">68% complete</p>
              <Link
                href={`/teta/dashboard/course/${courseId}`}
                className="mt-4 inline-flex text-sm font-bold text-amber-800 underline underline-offset-2"
              >
                Continue learning
              </Link>
            </Card>

            <Card className="p-5 sm:p-6">
              <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                Upcoming physical workshop
              </p>
              <p className="mt-4 font-heading text-2xl font-bold text-navy">
                18 Jan 2027
              </p>
              <p className="mt-2 font-semibold text-steel">09:00 - 15:00</p>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                CAD Drawing Set Practical
                <br />
                TETA Practical Workshop
              </p>
              <p className="mt-2 text-xs leading-5 text-slate-500">
                {ADDRESS_SHORT}
              </p>
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex text-xs font-bold text-amber-800 underline underline-offset-2"
              >
                Workshop directions
              </a>
              <Link
                href="#workshop-schedule"
                className="mt-4 inline-flex text-sm font-bold text-amber-800 underline underline-offset-2"
              >
                View workshop schedule
              </Link>
            </Card>

            <Card className="p-5 sm:p-6">
              <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                Instructor announcement
              </p>
              <h3 className="mt-4 font-heading text-lg font-bold uppercase text-navy">
                CAD practical preparation
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Bring your drawing set and review the layer-management
                checklist before the next CAD practical.
              </p>
              <p className="mt-4 text-xs font-semibold text-slate-500">
                Sample notice / 12 Jan 2027
              </p>
            </Card>
          </div>
        </section>

        <div className="mt-10 grid gap-8 lg:grid-cols-[15rem_minmax(0,1fr)]">
          <aside className="self-start rounded-md border border-slate-200 bg-white p-4 lg:sticky lg:top-6">
            <h2 className="px-3 py-2 text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
              Student menu
            </h2>
            <nav aria-label="Student dashboard">
              <ul className="flex gap-2 overflow-x-auto lg:grid lg:gap-1">
                {dashboardLinks.map((item) => (
                  <li key={item.href} className="shrink-0 lg:shrink">
                    <Link
                      href={item.href}
                      className="block rounded px-3 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-surface hover:text-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          <div className="grid gap-6">
            <section id="my-courses" aria-labelledby="my-courses-heading">
              <h2
                id="my-courses-heading"
                className="mb-4 font-heading text-xl font-bold uppercase tracking-wide text-navy"
              >
                My Courses
              </h2>
              <Card className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                <div className="max-w-2xl">
                  <p className="text-xs font-bold uppercase tracking-wide text-amber-700">
                    Hybrid / In progress
                  </p>
                  <h3 className="mt-2 font-heading text-lg font-bold uppercase text-navy">
                    {courseTitle}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Online CAD modules with scheduled workshop practicals.
                  </p>
                </div>
                <Link
                  href={`/teta/dashboard/course/${courseId}`}
                  className="inline-flex min-h-11 shrink-0 items-center justify-center rounded bg-navy px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-steel focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber"
                >
                  Open Course
                </Link>
              </Card>
            </section>

            <section
              id="workshop-schedule"
              aria-labelledby="workshop-heading"
              className="scroll-mt-6"
            >
              <h2
                id="workshop-heading"
                className="mb-4 font-heading text-xl font-bold uppercase tracking-wide text-navy"
              >
                Workshop Schedule
              </h2>
              <Card className="flex flex-col gap-2 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                <div>
                  <p className="font-bold text-navy">
                    CAD Drawing Set Practical
                  </p>
                  <p className="mt-1 text-sm text-slate-600">
                    Physical workshop / {ADDRESS_SHORT}
                  </p>
                </div>
                <p className="text-sm font-semibold text-steel">
                  18 January 2027 / 09:00 - 15:00
                </p>
              </Card>
            </section>

            <section
              id="assignments"
              aria-labelledby="assignments-heading"
              className="scroll-mt-6"
            >
              <h2
                id="assignments-heading"
                className="mb-4 font-heading text-xl font-bold uppercase tracking-wide text-navy"
              >
                Assignments &amp; CAD Submissions
              </h2>
              <Card className="p-5 sm:p-6">
                <p className="font-bold text-navy">
                  Drawing Set Exercise
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Sample assignment: prepare a coordinated drawing set for
                  instructor review. Submission storage is not connected in
                  this preview.
                </p>
                <Link
                  href={`/teta/dashboard/course/${courseId}`}
                  className="mt-4 inline-flex text-sm font-bold text-amber-800 underline underline-offset-2"
                >
                  Review course module
                </Link>
              </Card>
            </section>

            <section
              id="certificates"
              aria-labelledby="certificates-heading"
              className="scroll-mt-6"
            >
              <h2
                id="certificates-heading"
                className="mb-4 font-heading text-xl font-bold uppercase tracking-wide text-navy"
              >
                Certificates
              </h2>
              <Card className="p-5 sm:p-6">
                <p className="text-sm leading-6 text-slate-600">
                  No learner certificate is connected to this sample
                  dashboard. Issued credentials can be checked on the public
                  verification page.
                </p>
                <Link
                  href="/teta/verify"
                  className="mt-4 inline-flex text-sm font-bold text-amber-800 underline underline-offset-2"
                >
                  Open certificate verification
                </Link>
              </Card>
            </section>

            <section
              id="tuition"
              aria-labelledby="tuition-heading"
              className="scroll-mt-6"
            >
              <h2
                id="tuition-heading"
                className="mb-4 font-heading text-xl font-bold uppercase tracking-wide text-navy"
              >
                Tuition &amp; Receipts
              </h2>
              <Card className="p-5 sm:p-6">
                <p className="text-sm leading-6 text-slate-600">
                  Payment records and receipts are not connected in this
                  preview. Contact TETA for current tuition and payment
                  information.
                </p>
                <a
                  href={`mailto:${EMAIL}?subject=TETA%20Tuition%20Enquiry`}
                  className="mt-4 inline-flex text-sm font-bold text-amber-800 underline underline-offset-2"
                >
                  Contact TETA
                </a>
              </Card>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
