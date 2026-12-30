import { randomUUID } from "node:crypto";
import {
  getSupabaseAdminClient,
  SupabaseConfigurationError,
} from "@/lib/supabaseClient";

export const runtime = "nodejs";

const courseIdPattern =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
type PaymentRegion = "Nigeria" | "West Africa" | "International";

function isPaymentRegion(value: unknown): value is PaymentRegion {
  return (
    value === "Nigeria" ||
    value === "West Africa" ||
    value === "International"
  );
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isHttpsUrl(value: string) {
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  const authorization = request.headers.get("authorization");
  const bearerMatch = authorization?.match(/^Bearer\s+([^\s]+)$/i);
  if (!bearerMatch) {
    return Response.json(
      { error: "Authentication is required to initialize tuition payment." },
      { status: 401 },
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Request body must be valid JSON." }, { status: 400 });
  }

  if (
    !isRecord(payload) ||
    typeof payload.courseId !== "string" ||
    !courseIdPattern.test(payload.courseId) ||
    !isPaymentRegion(payload.region)
  ) {
    return Response.json(
      { error: "A valid courseId and country region are required." },
      { status: 400 },
    );
  }

  const provider = process.env.PAYMENT_PROVIDER?.toUpperCase();
  if (provider !== "PAYSTACK" && provider !== "FLUTTERWAVE") {
    return Response.json(
      { error: "Configure PAYMENT_PROVIDER as PAYSTACK or FLUTTERWAVE." },
      { status: 503 },
    );
  }

  const secretKey =
    provider === "PAYSTACK"
      ? process.env.PAYSTACK_SECRET_KEY
      : process.env.FLUTTERWAVE_SECRET_KEY;
  const callbackUrl = process.env.PAYMENT_CALLBACK_URL;

  if (!secretKey || !callbackUrl || !isHttpsUrl(callbackUrl)) {
    return Response.json(
      {
        error:
          "The selected payment provider secret and an HTTPS callback URL must be configured.",
      },
      { status: 503 },
    );
  }

  let supabase;
  try {
    supabase = getSupabaseAdminClient();
  } catch (error) {
    if (error instanceof SupabaseConfigurationError) {
      return Response.json(
        { error: "Payment service is not configured on the server." },
        { status: 503 },
      );
    }

    throw error;
  }

  const { data: authData, error: authError } = await supabase.auth.getUser(
    bearerMatch[1],
  );
  if (authError || !authData.user) {
    return Response.json({ error: "Invalid or expired session." }, { status: 401 });
  }

  if (!authData.user.email || !authData.user.email_confirmed_at) {
    return Response.json(
      { error: "A verified email address is required for checkout." },
      { status: 400 },
    );
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("role, full_name")
    .eq("id", authData.user.id)
    .maybeSingle();

  if (profileError) {
    console.error("Student profile lookup failed.", { code: profileError.code });
    return Response.json(
      { error: "Unable to verify the student profile." },
      { status: 500 },
    );
  }

  if (!profile || profile.role !== "student") {
    return Response.json(
      { error: "Only student accounts can initialize course tuition." },
      { status: 403 },
    );
  }

  const { data: course, error: courseError } = await supabase
    .from("courses")
    .select("id, title, tuition_ngn, tuition_usd")
    .eq("id", payload.courseId)
    .eq("is_published", true)
    .maybeSingle();

  if (courseError) {
    console.error("Course lookup failed during payment initialization.", {
      code: courseError.code,
    });
    return Response.json(
      { error: "Unable to load course tuition." },
      { status: 500 },
    );
  }

  if (!course) {
    return Response.json({ error: "Published course not found." }, { status: 404 });
  }

  const region = payload.region;
  const currency = region === "Nigeria" ? "NGN" : "USD";
  const amount = Number(currency === "NGN" ? course.tuition_ngn : course.tuition_usd);

  if (!Number.isFinite(amount) || amount <= 0) {
    return Response.json(
      { error: `Tuition is not configured for ${currency}.` },
      { status: 409 },
    );
  }

  const providerName = provider === "PAYSTACK" ? "paystack" : "flutterwave";
  const reference = `TV-${randomUUID()}`;
  const { data: enrollment, error: enrollmentError } = await supabase
    .from("enrollments")
    .insert({
      student_id: authData.user.id,
      course_id: course.id,
      status: "pending",
      progress_percent: 0,
      payment_status: "pending",
      payment_provider: providerName,
      payment_reference: reference,
      payment_region: region,
      payment_currency: currency,
      payment_amount: amount,
    })
    .select("id")
    .single();

  if (enrollmentError) {
    console.error("Enrollment could not be created for checkout.", {
      code: enrollmentError.code,
    });
    return Response.json(
      { error: "Unable to prepare this enrollment for checkout." },
      { status: 500 },
    );
  }

  const providerUrl =
    provider === "PAYSTACK"
      ? "https://api.paystack.co/transaction/initialize"
      : "https://api.flutterwave.com/v3/payments";
  const providerPayload =
    provider === "PAYSTACK"
      ? {
          email: authData.user.email,
          amount: Math.round(amount * 100),
          currency,
          reference,
          callback_url: callbackUrl,
          metadata: {
            enrollment_id: enrollment.id,
            course_id: course.id,
          },
        }
      : {
          tx_ref: reference,
          amount: Number(amount.toFixed(2)),
          currency,
          redirect_url: callbackUrl,
          customer: {
            email: authData.user.email,
            name: profile.full_name,
          },
          meta: {
            enrollment_id: enrollment.id,
            course_id: course.id,
          },
          customizations: {
            title: "TETA Course Tuition",
            description: course.title,
          },
        };

  let providerResponse: Response;
  try {
    providerResponse = await fetch(providerUrl, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${secretKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(providerPayload),
      signal: AbortSignal.timeout(15000),
    });
  } catch {
    console.error("Payment provider request failed.", { provider: providerName });
    return Response.json(
      {
        error:
          "Checkout could not be initialized. The enrollment remains pending; try again or contact TETA.",
      },
      { status: 502 },
    );
  }

  let providerResult: unknown;
  try {
    providerResult = await providerResponse.json();
  } catch {
    console.error("Payment provider returned an unreadable response.", {
      provider: providerName,
      status: providerResponse.status,
    });
    return Response.json(
      { error: "Payment provider returned an invalid response." },
      { status: 502 },
    );
  }

  const providerData =
    isRecord(providerResult) && isRecord(providerResult.data)
      ? providerResult.data
      : null;
  const providerReportedSuccess =
    isRecord(providerResult) &&
    (provider === "PAYSTACK"
      ? providerResult.status === true
      : providerResult.status === "success");
  const checkoutUrl =
    providerData &&
    (provider === "PAYSTACK"
      ? providerData.authorization_url
      : providerData.link);
  const checkoutHost =
    provider === "PAYSTACK" ? "checkout.paystack.com" : "checkout.flutterwave.com";
  const checkoutUrlIsTrusted =
    typeof checkoutUrl === "string" &&
    (() => {
      try {
        const parsedUrl = new URL(checkoutUrl);
        return (
          parsedUrl.protocol === "https:" &&
          parsedUrl.hostname === checkoutHost
        );
      } catch {
        return false;
      }
    })();
  const providerReferenceMatches =
    provider !== "PAYSTACK" ||
    (providerData && providerData.reference === reference);

  if (
    !providerResponse.ok ||
    !providerReportedSuccess ||
    !checkoutUrlIsTrusted ||
    !providerReferenceMatches ||
    typeof checkoutUrl !== "string"
  ) {
    console.error("Payment provider rejected checkout initialization.", {
      provider: providerName,
      status: providerResponse.status,
    });
    return Response.json(
      {
        error:
          "Payment provider did not return a valid checkout session. Enrollment remains pending.",
      },
      { status: 502 },
    );
  }

  return Response.json(
    {
      enrollmentId: enrollment.id,
      reference,
      checkoutUrl,
      provider: providerName,
      currency,
      amount,
      paymentStatus: "pending",
    },
    { status: 201 },
  );
}
