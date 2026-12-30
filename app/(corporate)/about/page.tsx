import Link from "next/link";
import type { Metadata } from "next";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "About TEYWET VENTURES",
  description:
    "Learn about TEYWET VENTURES' engineering mission, TETA academy integration, HSE policy, and quality commitments.",
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-7xl px-6 py-14 sm:px-10 lg:px-12 lg:py-20">
          <p className="text-sm font-bold uppercase tracking-authority text-amber">
            About TEYWET VENTURES
          </p>
          <h1 className="mt-4 max-w-4xl font-heading text-3xl font-bold uppercase leading-tight tracking-authority sm:text-4xl lg:text-5xl">
            Engineering integrity. Technical capacity.
          </h1>
          <p className="mt-5 max-w-3xl leading-7 text-slate-300">
            A Nigerian engineering and technical training enterprise focused
            on disciplined delivery, practical capability, and workforce
            development for Africa and international markets.
          </p>
          <p className="mt-4 max-w-3xl text-sm leading-6 text-slate-300">
            Strategically located in the Atan-Ota industrial hub of Ogun State,
            we serve Lagos, Nigeria, and West Africa.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-14 sm:px-10 lg:px-12 lg:py-20">
        <div className="grid gap-5 md:grid-cols-2">
          <Card className="p-7 sm:p-9">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700">
              Our vision
            </p>
            <h2 className="mt-3 font-heading text-2xl font-bold uppercase tracking-wide text-navy">
              Raise engineering capability across Africa.
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              Contribute to a future where engineering integrity, competent
              technical practice, and skilled people strengthen industry and
              infrastructure.
            </p>
          </Card>
          <Card className="border-navy bg-navy p-7 text-white sm:p-9">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber">
              Our mission
            </p>
            <h2 className="mt-3 font-heading text-2xl font-bold uppercase tracking-wide">
              Deliver with discipline. Build capacity.
            </h2>
            <p className="mt-4 leading-7 text-slate-300">
              Provide coordinated engineering and construction services while
              developing technical knowledge through practical, industry-led
              training.
            </p>
          </Card>
        </div>
      </section>

      <section className="bg-surface">
        <div className="mx-auto max-w-7xl px-6 py-14 sm:px-10 lg:px-12 lg:py-20">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-authority text-amber-700">
              How we are organized
            </p>
            <h2 className="mt-4 font-heading text-3xl font-bold uppercase tracking-authority text-navy">
              One enterprise. Integrated capability.
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              Engineering and construction delivery connects with technical
              education through TETA, creating a structure that links project
              requirements with workforce capacity building.
            </p>
          </div>

          <Card className="mt-9 p-6 sm:p-8">
            <div className="mx-auto max-w-2xl rounded-md border border-navy bg-navy px-5 py-5 text-center text-white">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber">
                Parent enterprise
              </p>
              <h3 className="mt-2 font-heading text-xl font-bold uppercase tracking-wide">
                TEYWET VENTURES
              </h3>
              <p className="mt-2 text-sm text-slate-300">
                Engineering, construction, technical services, and workforce
                development
              </p>
            </div>
            <div
              aria-hidden="true"
              className="mx-auto h-8 w-px bg-amber-500"
            />
            <div className="mx-auto grid max-w-4xl gap-5 md:grid-cols-2">
              <div className="border-t-2 border-amber bg-surface p-6">
                <p className="text-xs font-bold uppercase tracking-wide text-amber-700">
                  Engineering &amp; Construction
                </p>
                <h3 className="mt-2 font-heading text-lg font-bold uppercase tracking-wide text-navy">
                  Project delivery
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  Engineering design, fabrication, consultancy, and civil and
                  building construction capabilities.
                </p>
                <Link
                  href="/#capabilities"
                  className="mt-4 inline-flex text-sm font-bold text-amber-800 underline underline-offset-2"
                >
                  Explore capabilities
                </Link>
              </div>
              <div className="border-t-2 border-amber bg-surface p-6">
                <p className="text-xs font-bold uppercase tracking-wide text-amber-700">
                  Academy
                </p>
                <h3 className="mt-2 font-heading text-lg font-bold uppercase tracking-wide text-navy">
                  Teywet Engineering &amp; Technical Academy
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  TETA develops technical capacity through online learning and
                  instructor-led practical training.
                </p>
                <Link
                  href="/teta"
                  className="mt-4 inline-flex text-sm font-bold text-amber-800 underline underline-offset-2"
                >
                  Explore TETA
                </Link>
              </div>
            </div>
            <p className="mx-auto mt-6 max-w-3xl text-center text-xs leading-5 text-slate-500">
              The structure describes TEYWET VENTURES&apos; operating model;
              specific project and training arrangements are defined by their
              respective scopes.
            </p>
          </Card>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-14 sm:px-10 lg:px-12 lg:py-20">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-authority text-amber-700">
            Responsible delivery
          </p>
          <h2 className="mt-4 font-heading text-3xl font-bold uppercase tracking-authority text-navy">
            HSE &amp; Quality Commitments
          </h2>
          <p className="mt-4 leading-7 text-slate-600">
            Health, safety, environmental care, and quality considerations
            inform how work is planned, reviewed, and delivered.
          </p>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <Card className="p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700">
              HSE policy
            </p>
            <h3 className="mt-3 font-heading text-xl font-bold uppercase tracking-wide text-navy">
              Protect people. Respect the environment.
            </h3>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              We are committed to identifying hazards, assessing task risks,
              briefing people on safe work methods, and using appropriate
              protective controls. Environmental impacts are considered in
              project planning, site practice, and material handling.
            </p>
            <ul className="mt-5 space-y-2 text-sm leading-6 text-slate-600">
              <li>Task-based risk assessment and workforce communication</li>
              <li>Suitable PPE and site-specific safety controls</li>
              <li>Incident reporting and continual learning</li>
            </ul>
          </Card>
          <Card className="p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700">
              Quality assurance
            </p>
            <h3 className="mt-3 font-heading text-xl font-bold uppercase tracking-wide text-navy">
              Plan clearly. Verify the work.
            </h3>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              Quality assurance is based on agreed scope, applicable
              specifications, controlled technical information, and defined
              review and inspection points.
            </p>
            <ul className="mt-5 space-y-2 text-sm leading-6 text-slate-600">
              <li>Technical document and revision control</li>
              <li>Inspection records and deliverable review</li>
              <li>Corrective action and improvement tracking</li>
            </ul>
          </Card>
        </div>
        <p className="mt-5 text-xs leading-5 text-slate-500">
          Project-specific HSE and quality requirements are confirmed for each
          scope. No third-party certification is implied by these commitments.
        </p>
      </section>
    </>
  );
}
