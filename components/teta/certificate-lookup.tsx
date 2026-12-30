"use client";

import { useState, type FormEvent } from "react";
import { Card } from "@/components/ui/card";
import { TextInput } from "@/components/ui/form-field";

const demoCertificate = {
  id: "TETA-2026-0894",
  graduateName: "Sample Graduate (Demo Record)",
  course: "Professional AutoCAD & 3D Industrial Design",
  issueDate: "16 February 2026",
  status: "Valid (Sample Record)",
};

type LookupStatus = "idle" | "found" | "not-found";

export function CertificateLookup() {
  const [certificateId, setCertificateId] = useState(demoCertificate.id);
  const [lookupStatus, setLookupStatus] = useState<LookupStatus>("idle");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLookupStatus(
      certificateId.trim().toUpperCase() === demoCertificate.id
        ? "found"
        : "not-found",
    );
  }

  return (
    <>
      <Card className="p-6 sm:p-8">
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-5 sm:flex-row sm:items-end"
        >
          <div className="flex-1">
            <TextInput
              label="TETA Certificate ID"
              name="certificateId"
              value={certificateId}
              onChange={(event) => {
                setCertificateId(event.currentTarget.value);
                setLookupStatus("idle");
              }}
              placeholder="Example: TETA-2026-0894"
              autoComplete="off"
              required
            />
          </div>
          <button
            type="submit"
            className="inline-flex min-h-12 items-center justify-center rounded bg-navy px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-steel focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber"
          >
            Verify Certificate
          </button>
        </form>
      </Card>

      {lookupStatus === "found" ? (
        <Card
          aria-live="polite"
          className="mt-6 border-emerald-300 bg-emerald-50 p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-heading text-xl font-bold uppercase tracking-wide text-navy">
              Sample certificate match
            </h2>
            <span className="rounded-full border border-emerald-300 bg-white px-3 py-1 text-xs font-bold uppercase tracking-wide text-emerald-800">
              {demoCertificate.status}
            </span>
          </div>
          <dl className="mt-6 grid gap-5 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-bold uppercase tracking-wide text-slate-500">
                Graduate name
              </dt>
              <dd className="mt-1 font-semibold text-navy">
                {demoCertificate.graduateName}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-bold uppercase tracking-wide text-slate-500">
                Certificate ID
              </dt>
              <dd className="mt-1 font-mono font-semibold text-navy">
                {demoCertificate.id}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-bold uppercase tracking-wide text-slate-500">
                Course completed
              </dt>
              <dd className="mt-1 font-semibold text-navy">
                {demoCertificate.course}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-bold uppercase tracking-wide text-slate-500">
                Issue date
              </dt>
              <dd className="mt-1 font-semibold text-navy">
                {demoCertificate.issueDate}
              </dd>
            </div>
          </dl>
        </Card>
      ) : null}

      {lookupStatus === "not-found" ? (
        <p
          role="status"
          className="mt-6 rounded border border-amber-300 bg-amber/10 p-4 text-sm leading-6 text-steel"
        >
          No matching sample record was found. This demonstration does not
          check TETA&apos;s live records. Contact TETA directly to confirm an
          issued certificate.
        </p>
      ) : null}
    </>
  );
}
