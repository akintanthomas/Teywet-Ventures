import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { TetaNavigation } from "@/components/layout/teta-navigation";
import { AuthForm } from "@/components/teta/auth-form";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "TETA Student Enrollment",
  description:
    "Request enrollment in a Teywet Engineering & Technical Academy course.",
};

export default function TetaRegisterPage() {
  return (
    <>
      <TetaNavigation />
      <main className="bg-surface">
        <section className="mx-auto max-w-6xl px-6 py-14 sm:px-10 lg:px-12 lg:py-20">
          <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-authority text-amber-700">
                TETA Student Enrollment
              </p>
              <h1 className="mt-4 font-heading text-3xl font-bold uppercase tracking-authority text-navy sm:text-4xl">
                Start your technical learning journey.
              </h1>
              <p className="mt-5 leading-7 text-slate-600">
                Share your contact details and course interest to begin an
                enrollment enquiry with the academy.
              </p>
              <p className="mt-5 text-xs leading-5 text-slate-500">
                Enrollment is a UI preview. Submitted information is not sent or
                stored because a registration service is not configured.
              </p>
            </div>
            <Card className="rounded-md p-6 sm:p-9">
              <h2 className="mb-6 font-heading text-xl font-bold uppercase tracking-wide text-navy">
                Student enrollment
              </h2>
              <AuthForm mode="register" />
            </Card>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
