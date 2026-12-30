import type { Metadata } from "next";
import { Card } from "@/components/ui/card";
import { QuoteForm } from "@/components/ui/quote-form";
import { departments } from "@/lib/departmentsData";
import {
  PHONE_DISPLAY,
  PHONE_HREF,
  WHATSAPP_HREF,
} from "@/lib/contactInfo";

export const metadata: Metadata = {
  title: "Request an Engineering Quote",
  description:
    "Send TEYWET VENTURES your project scope, timeline, and supporting engineering documents.",
};

export default async function QuotePage({
  searchParams,
}: {
  searchParams: Promise<{ department?: string | string[] }>;
}) {
  const params = await searchParams;
  const requestedDepartment = Array.isArray(params.department)
    ? params.department[0]
    : params.department;
  const initialDepartment = departments.some(
    (department) => department.slug === requestedDepartment,
  )
    ? requestedDepartment
    : "";

  return (
    <section className="bg-surface">
      <div className="mx-auto max-w-7xl px-6 py-14 sm:px-10 lg:px-12 lg:py-20">
        <div className="mx-auto max-w-4xl">
          <p className="text-sm font-bold uppercase tracking-authority text-amber-700">
            Corporate &amp; project enquiries
          </p>
          <h1 className="mt-4 text-3xl uppercase tracking-authority text-navy sm:text-4xl">
            Request an Engineering Quote
          </h1>
          <p className="mt-5 max-w-3xl leading-7 text-slate-600">
            Provide your organization and project details so our team can
            understand the scope, department, and expected timeline. You can
            include relevant drawings and BOQs with your email enquiry.
          </p>

          <Card className="mt-7 flex flex-col gap-5 border-navy bg-navy p-5 text-white sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber">
                Urgent engineering RFQ?
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-200">
                Call or WhatsApp our team:{" "}
                <a
                  href={PHONE_HREF}
                  className="font-bold text-white underline decoration-amber underline-offset-4"
                >
                  {PHONE_DISPLAY}
                </a>
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={PHONE_HREF}
                className="inline-flex min-h-11 items-center justify-center rounded bg-amber px-4 py-2.5 text-sm font-bold text-navy transition-colors hover:bg-amber-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber"
              >
                Call now
              </a>
              <a
                href={WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center rounded border border-white/30 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:border-amber hover:text-amber focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber"
              >
                WhatsApp
              </a>
            </div>
          </Card>

          <Card className="mt-9 rounded-md p-6 sm:p-9">
            <QuoteForm initialDepartment={initialDepartment} />
          </Card>
        </div>
      </div>
    </section>
  );
}
