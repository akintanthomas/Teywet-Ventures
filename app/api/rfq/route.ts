import { NextRequest, NextResponse } from "next/server";
import { departments } from "@/lib/departmentsData";
import {
  getSupabaseAdminClient,
  SupabaseConfigurationError,
} from "@/lib/supabaseClient";

export const runtime = "nodejs";

const allowedRegions = ["Nigeria", "West Africa", "International"] as const;
type CountryRegion = (typeof allowedRegions)[number];
const departmentSlugs = new Set<string>(
  departments.map((department) => department.slug),
);

function isAllowedRegion(value: string): value is CountryRegion {
  return allowedRegions.some((region) => region === value);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readText(value: unknown, maxLength: number) {
  if (typeof value !== "string") {
    return null;
  }

  const text = value.trim();
  return text.length > 0 && text.length <= maxLength ? text : null;
}

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function isHttpsUrl(value: string) {
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}

export async function POST(request: NextRequest): Promise<NextResponse> {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Request body must be valid JSON." },
      { status: 400 },
    );
  }

  if (!isRecord(payload)) {
    return NextResponse.json(
      { error: "Request body must be an object." },
      { status: 400 },
    );
  }

  const companyName = readText(payload.companyName, 200);
  const contactPerson = readText(payload.contactPerson, 200);
  const email = readText(payload.email, 254);
  const phone = readText(payload.phone, 40);
  const countryRegion = readText(payload.countryRegion, 40);
  const department = readText(payload.department, 100);
  const projectTimeline = readText(payload.projectTimeline, 100);
  const projectDescription = readText(payload.projectDescription, 5000);
  const uploadedFileUrls = payload.uploadedFileUrls ?? [];

  if (
    !companyName ||
    !contactPerson ||
    !email ||
    !isEmail(email) ||
    !phone ||
    !countryRegion ||
    !isAllowedRegion(countryRegion) ||
    !department ||
    !departmentSlugs.has(department) ||
    !projectTimeline ||
    !projectDescription
  ) {
    return NextResponse.json(
      { error: "One or more required RFQ fields are missing or invalid." },
      { status: 400 },
    );
  }

  if (
    !Array.isArray(uploadedFileUrls) ||
    uploadedFileUrls.length > 10 ||
    uploadedFileUrls.some(
      (url) =>
        typeof url !== "string" ||
        url.length > 2048 ||
        !isHttpsUrl(url),
    )
  ) {
    return NextResponse.json(
      { error: "Uploaded files must be provided as up to 10 HTTPS URLs." },
      { status: 400 },
    );
  }

  let supabase: ReturnType<typeof getSupabaseAdminClient>;
  try {
    supabase = getSupabaseAdminClient();
  } catch (error) {
    if (error instanceof SupabaseConfigurationError) {
      if (process.env.NODE_ENV !== "production") {
        return NextResponse.json(
          {
            mock: true,
            message:
              "Local preview only: this RFQ was validated but not stored.",
          },
          { status: 202 },
        );
      }

      return NextResponse.json(
        { error: "RFQ service is not configured on the server." },
        { status: 503 },
      );
    }

    throw error;
  }

  const { data, error } = await supabase
    .from("rfq_submissions")
    .insert({
      company_name: companyName,
      contact_person: contactPerson,
      email,
      phone,
      country_region: countryRegion,
      department,
      project_timeline: projectTimeline,
      project_description: projectDescription,
      uploaded_file_urls: uploadedFileUrls,
    })
    .select("id, created_at")
    .single();

  if (error) {
    console.error("RFQ submission could not be stored.", {
      code: error.code,
    });
    return NextResponse.json(
      { error: "Unable to store this RFQ submission." },
      { status: 500 },
    );
  }

  return NextResponse.json(
    { id: data.id, submittedAt: data.created_at },
    { status: 201 },
  );
}
