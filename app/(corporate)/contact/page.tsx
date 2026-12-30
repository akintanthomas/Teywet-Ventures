import type { Metadata } from "next";
import { ContactInquiryTabs } from "@/components/corporate/contact-inquiry-tabs";
import { Card } from "@/components/ui/card";
import {
  ADDRESS_FULL,
  BUSINESS_HOURS,
  EMAIL,
  GOOGLE_MAPS_URL,
  PHONE_DISPLAY,
  PHONE_HREF,
  WHATSAPP_HREF,
} from "@/lib/contactInfo";

export const metadata: Metadata = {
  title: "Contact TEYWET VENTURES",
  description:
    "Contact TEYWET VENTURES for engineering enquiries or TETA Academy admissions.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-7xl px-6 py-14 sm:px-10 lg:px-12 lg:py-20">
          <p className="text-sm font-bold uppercase tracking-authority text-amber">
            Contact
          </p>
          <h1 className="mt-4 max-w-4xl font-heading text-3xl font-bold uppercase leading-tight tracking-authority sm:text-4xl lg:text-5xl">
            Start a technical conversation.
          </h1>
          <p className="mt-5 max-w-3xl leading-7 text-slate-300">
            Choose the right enquiry path for engineering and construction
            services or TETA Academy admissions.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-6 py-12 sm:px-10 lg:grid-cols-[1.25fr_0.75fr] lg:px-12 lg:py-16">
        <ContactInquiryTabs />

        <aside className="grid content-start gap-5">
          <Card className="p-6">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700">
              Headquarters &amp; TETA Workshop
            </p>
            <h2 className="mt-3 font-heading text-lg font-bold uppercase tracking-wide text-navy">
              Office &amp; Campus Address
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              {ADDRESS_FULL}
            </p>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Landmark: Behind MRS Filling Station, Ketu Onigbongbo, Atan-Ota.
            </p>
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-11 items-center justify-center rounded bg-navy px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-steel focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber"
            >
              Open in Google Maps
            </a>
          </Card>

          <Card className="p-6">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700">
              Business hours
            </p>
            <p className="mt-3 text-sm font-semibold leading-6 text-navy">
              {BUSINESS_HOURS}
            </p>
            <a
              href={`mailto:${EMAIL}`}
              className="mt-4 inline-block text-sm font-semibold text-amber-800 underline underline-offset-2"
            >
              {EMAIL}
            </a>
          </Card>

          <Card className="border-amber/40 p-6">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700">
              Direct line
            </p>
            <h2 className="mt-3 font-heading text-lg font-bold uppercase tracking-wide text-navy">
              Call TEYWET VENTURES
            </h2>
            <a
              href={PHONE_HREF}
              className="mt-2 inline-flex text-lg font-bold tracking-wide text-navy underline decoration-amber underline-offset-4"
            >
              {PHONE_DISPLAY}
            </a>
            <a
              href={PHONE_HREF}
              className="mt-5 inline-flex min-h-11 items-center justify-center rounded bg-navy px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-steel focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber"
            >
              Call now
            </a>
          </Card>

          <Card className="border-navy bg-navy p-6 text-white">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber">
              WhatsApp consultation
            </p>
            <h2 className="mt-3 font-heading text-lg font-bold uppercase tracking-wide">
              Continue the conversation.
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              Message our team directly at {PHONE_DISPLAY}.
            </p>
            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-11 items-center justify-center rounded bg-amber px-5 py-2.5 text-sm font-bold text-navy transition-colors hover:bg-amber-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber"
            >
              WhatsApp consultation
            </a>
          </Card>
        </aside>

        <div className="lg:col-span-2">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700">
                Find the facility
              </p>
              <h2 className="mt-2 font-heading text-xl font-bold uppercase tracking-wide text-navy">
                Atan-Ota, Ogun State
              </h2>
            </div>
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-bold text-amber-800 underline underline-offset-2"
            >
              Open in Google Maps
            </a>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-slate-200 sm:aspect-video">
            <iframe
              title="TEYWET VENTURES headquarters and TETA workshop in Atan-Ota, Ogun State"
              src={`https://www.google.com/maps?q=${encodeURIComponent(ADDRESS_FULL)}&output=embed`}
              className="absolute inset-0 h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </>
  );
}
