import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { departments } from "@/lib/departmentsData";

export const metadata: Metadata = {
  title: "Request a Quote",
  description:
    "Share your project requirements with TEYWET VENTURES to start a quote request.",
};

export default async function LegacyRequestQuotePage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string | string[] }>;
}) {
  const params = await searchParams;
  const requestedService = Array.isArray(params.service)
    ? params.service[0]
    : params.service;
  const department = departments.find(
    (item) =>
      item.slug === requestedService || item.name === requestedService,
  );

  redirect(
    department ? `/quote?department=${department.slug}` : "/quote",
  );
}
