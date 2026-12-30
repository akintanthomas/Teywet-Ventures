import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { TetaNavigation } from "@/components/layout/teta-navigation";
import { CourseCatalog } from "@/components/teta/course-catalog";
import { ADDRESS_SHORT, GOOGLE_MAPS_URL } from "@/lib/contactInfo";

export const metadata: Metadata = {
  title: "TETA Course Catalog",
  description:
    "Browse sample TETA courses in CAD, welding, construction, and industrial safety.",
};

export default function TetaCoursesPage() {
  return (
    <>
      <TetaNavigation />
      <main>
        <section className="bg-navy text-white">
          <div className="mx-auto max-w-7xl px-6 py-14 sm:px-10 lg:px-12 lg:py-20">
            <p className="text-sm font-bold uppercase tracking-authority text-amber">
              TETA course catalog
            </p>
            <h1 className="mt-4 max-w-4xl text-3xl uppercase leading-tight tracking-authority sm:text-4xl lg:text-5xl">
              Technical training for practical outcomes.
            </h1>
            <p className="mt-5 max-w-2xl leading-7 text-slate-300">
              Explore course outlines, delivery modes, indicative durations,
              and sample tuition for the academy&apos;s technical pathways.
            </p>
            <p className="mt-4 text-sm leading-6 text-slate-200">
              On-site practicals are held at {ADDRESS_SHORT}.{" "}
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-amber underline underline-offset-2"
              >
                View directions
              </a>
            </p>
          </div>
        </section>
        <section className="mx-auto max-w-7xl px-6 py-12 sm:px-10 lg:px-12 lg:py-16">
          <div className="mb-7 rounded border border-amber/40 bg-amber/10 p-4 text-sm leading-6 text-steel">
            <strong className="text-navy">Sample catalog:</strong> Course
            schedules, tuition amounts, and certification details shown here
            are indicative examples and must be confirmed directly with TETA
            before applying.
          </div>
          <CourseCatalog />
        </section>
      </main>
      <Footer />
    </>
  );
}
