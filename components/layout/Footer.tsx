import Link from "next/link";
import { departments } from "@/lib/departmentsData";
import { TeywetLogo } from "@/components/ui/BrandLogos";
import {
  ADDRESS_FULL,
  EMAIL,
  GOOGLE_MAPS_URL,
  PHONE_DISPLAY,
  PHONE_HREF,
  WHATSAPP_HREF,
} from "@/lib/contactInfo";

export function Footer() {
  return (
    <footer id="contact" className="bg-navy text-slate-300">
      <div className="mx-auto max-w-7xl px-6 py-14 sm:px-10 lg:px-12 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <section>
            <Link href="/" aria-label="TEYWET VENTURES home">
              <TeywetLogo
                size={44}
                variant="light"
                tagline="Designs | Engineering | Training | Welding & Fabrication"
              />
            </Link>
            <p className="mt-3 text-sm leading-6 text-slate-400">
              Practical engineering expertise and technical training for
              businesses and people across Africa and international markets.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-sm font-bold uppercase tracking-authority text-white">
              Engineering Departments
            </h2>
            <ul className="mt-4 space-y-3">
              {departments.map((department) => (
                <li key={department.slug}>
                  <Link
                    href={`/departments/${department.slug}`}
                    className="text-sm leading-6 transition-colors hover:text-amber"
                  >
                    {department.name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="font-heading text-sm font-bold uppercase tracking-authority text-white">
              TETA Academy
            </h2>
            <ul className="mt-4 space-y-3">
              <li>
                <Link
                  href="/teta"
                  className="text-sm transition-colors hover:text-amber"
                >
                  Academy overview
                </Link>
              </li>
              <li>
                <Link
                  href="/teta/courses"
                  className="text-sm transition-colors hover:text-amber"
                >
                  Training and learning paths
                </Link>
              </li>
              <li>
                <Link
                  href="/teta/verify"
                  className="text-sm transition-colors hover:text-amber"
                >
                  Verify Certificate
                </Link>
              </li>
              <li>
                <Link
                  href="/teta/login"
                  className="text-sm transition-colors hover:text-amber"
                >
                  Student Portal
                </Link>
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-heading text-sm font-bold uppercase tracking-authority text-white">
              Contact &amp; Location
            </h2>
            <address className="mt-4 break-words text-sm leading-6 not-italic">
              {ADDRESS_FULL}
            </address>
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex text-sm font-semibold text-amber transition-colors hover:text-amber-300"
            >
              View on Google Maps <span aria-hidden="true">&nbsp;-&gt;</span>
            </a>
            <p className="mt-3 text-sm leading-6">
              <a
                href={PHONE_HREF}
                className="transition-colors hover:text-white"
              >
                {PHONE_DISPLAY}
              </a>
            </p>
            <a
              href={`mailto:${EMAIL}`}
              className="mt-2 inline-block text-sm text-amber transition-colors hover:text-amber-300"
            >
              {EMAIL}
            </a>
            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block text-sm font-semibold text-slate-200 transition-colors hover:text-amber"
            >
              WhatsApp {PHONE_DISPLAY}
            </a>
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="rounded border border-white/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-200">
                HSE Commitment
              </span>
              <span className="rounded border border-white/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-200">
                Quality Focus
              </span>
            </div>
          </section>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-white/15 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} TEYWET VENTURES. All rights reserved.</p>
          <p>Engineering capability. Practical excellence. Sustainable impact.</p>
        </div>
      </div>
    </footer>
  );
}
