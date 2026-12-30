import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { TetaNavigation } from "@/components/layout/teta-navigation";
import { CertificateLookup } from "@/components/teta/certificate-lookup";
import { TetaCertificatePreview } from "@/components/ui/EngineeringVisuals";
import { EMAIL } from "@/lib/contactInfo";

export const metadata: Metadata = {
  title: "TETA Certificate Verification",
  description:
    "Use the TETA demonstration certificate lookup and contact the academy for live credential confirmation.",
};

export default function TetaVerifyPage() {
  return (
    <>
      <TetaNavigation />
      <main className="bg-surface">
        <section className="mx-auto max-w-5xl px-6 py-14 sm:px-10 lg:px-12 lg:py-20">
          <p className="text-sm font-bold uppercase tracking-authority text-amber-700">
            Employer credential check
          </p>
          <h1 className="mt-4 font-heading text-3xl font-bold uppercase tracking-authority text-navy sm:text-4xl">
            Certificate Verification
          </h1>
          <p className="mt-5 max-w-3xl leading-7 text-slate-600">
            Enter a TETA Certificate ID to check the demonstration record. For
            confirmation of an actual graduate credential, contact TETA
            directly.
          </p>

          <div
            role="note"
            className="mt-7 rounded border border-amber/40 bg-amber/10 p-4 text-sm leading-6 text-steel"
          >
            <strong className="text-navy">Demo lookup only:</strong> This page
            uses a single mock record and is not connected to a live certificate
            registry. The sample result is not proof of a real qualification.
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
            <section aria-label="Certificate lookup">
              <CertificateLookup />
            </section>
            <aside aria-label="Sample TETA certificate" className="lg:sticky lg:top-8">
              <TetaCertificatePreview />
            </aside>
          </div>

          <p className="mt-6 text-xs leading-5 text-slate-500">
            Sample ID: <span className="font-mono">TETA-2026-0894</span>. For
            an official check, email{" "}
            <a
              href={`mailto:${EMAIL}?subject=TETA%20Certificate%20Verification`}
              className="font-semibold text-amber-800 underline underline-offset-2"
            >
              {EMAIL}
            </a>
            .
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
