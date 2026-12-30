import { NextRequest, NextResponse } from "next/server";
import {
  getSupabaseAdminClient,
  SupabaseConfigurationError,
} from "@/lib/supabaseClient";

export const runtime = "nodejs";

const verificationCodePattern = /^TETA-\d{4}-\d{4,8}$/i;
const demoCertificate = {
  verificationCode: "TETA-2026-0894",
  graduateName: "Sample Graduate (Demo Record)",
  course: "Professional AutoCAD & 3D Industrial Design",
  issuedAt: "2026-02-16T00:00:00.000Z",
};

export async function GET(request: NextRequest): Promise<NextResponse> {
  const certificateId = request.nextUrl.searchParams
    .get("id")
    ?.trim()
    .toUpperCase();

  if (!certificateId || !verificationCodePattern.test(certificateId)) {
    return NextResponse.json(
      { error: "Provide a valid TETA certificate ID." },
      { status: 400 },
    );
  }

  let supabase: ReturnType<typeof getSupabaseAdminClient>;
  try {
    supabase = getSupabaseAdminClient();
  } catch (error) {
    if (error instanceof SupabaseConfigurationError) {
      if (process.env.NODE_ENV !== "production") {
        const isDemoCertificate =
          certificateId === demoCertificate.verificationCode;
        return NextResponse.json(
          isDemoCertificate
            ? {
                verified: true,
                mock: true,
                certificate: {
                  verificationCode: demoCertificate.verificationCode,
                  graduateName: demoCertificate.graduateName,
                  course: demoCertificate.course,
                  issueDate: demoCertificate.issuedAt,
                  status: "valid",
                },
              }
            : { verified: false, status: "not_found", mock: true },
          { status: isDemoCertificate ? 200 : 404 },
        );
      }

      return NextResponse.json(
        {
          error: "Certificate verification is not configured on the server.",
        },
        { status: 503 },
      );
    }

    throw error;
  }

  const { data: certificate, error } = await supabase
    .from("certificates")
    .select(
      "verification_code, issued_at, valid_until, status, graduate:profiles!certificates_graduate_profile_id_fkey(full_name), course:courses!certificates_course_id_fkey(title)",
    )
    .eq("verification_code", certificateId)
    .maybeSingle();

  if (error) {
    console.error("Certificate verification lookup failed.", {
      code: error.code,
    });
    return NextResponse.json(
      { error: "Unable to verify this certificate at this time." },
      { status: 500 },
    );
  }

  if (!certificate) {
    return NextResponse.json(
      { verified: false, status: "not_found" },
      { status: 404 },
    );
  }

  const graduate = Array.isArray(certificate.graduate)
    ? certificate.graduate[0] ?? null
    : certificate.graduate;
  const course = Array.isArray(certificate.course)
    ? certificate.course[0] ?? null
    : certificate.course;
  const expiredByDate =
    certificate.valid_until !== null &&
    new Date(certificate.valid_until).getTime() < Date.now();
  const isValid = certificate.status === "valid" && !expiredByDate;

  return NextResponse.json({
    verified: isValid,
    certificate: {
      verificationCode: certificate.verification_code,
      graduateName: graduate?.full_name ?? null,
      course: course?.title ?? null,
      issueDate: certificate.issued_at,
      status: expiredByDate ? "expired" : certificate.status,
    },
  });
}
