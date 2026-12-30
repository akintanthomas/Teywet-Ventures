import Link from "next/link";
import { departments } from "@/lib/departmentsData";
import { TeywetLogo } from "@/components/ui/BrandLogos";
import {
  EMAIL,
  PHONE_DISPLAY,
  PHONE_HREF,
} from "@/lib/contactInfo";

const linkClass =
  "text-sm font-semibold text-slate-700 transition-colors hover:text-amber-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber";

function DepartmentLinks({ mobile = false }: { mobile?: boolean }) {
  return (
    <div
      className={
        mobile
          ? "mt-2 grid gap-1 border-l-2 border-amber pl-4"
          : "absolute left-0 top-full z-30 mt-3 hidden w-72 rounded-md border border-slate-200 bg-white p-2 shadow-xl group-open:block"
      }
    >
      {departments.map((department) => (
        <Link
          key={department.slug}
          href={`/departments/${department.slug}`}
          className="block rounded px-3 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-surface hover:text-navy"
        >
          {department.name}
        </Link>
      ))}
    </div>
  );
}

export function Navbar() {
  return (
    <header className="relative z-40">
      <div className="bg-navy text-slate-200">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-2.5 text-xs sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12">
          <p className="font-semibold uppercase tracking-wide text-[10px] text-slate-300 sm:text-xs">
            TEYWET VENTURES <span className="text-amber">—</span> Designs |
            Engineering | Training | Welding &amp; Fabrication
          </p>
          <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2 lg:justify-end">
            <a
              href={`mailto:${EMAIL}`}
              className="transition-colors hover:text-amber"
            >
              {EMAIL}
            </a>
            <a
              href={PHONE_HREF}
              className="text-slate-400 transition-colors hover:text-white"
            >
              Nigeria: {PHONE_DISPLAY}
            </a>
            <Link
              href="/teta/login"
              className="font-bold text-amber transition-colors hover:text-amber-300"
            >
              TETA Student Portal Login <span aria-hidden="true">-&gt;</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-4 px-5 py-4 sm:px-8 lg:flex-nowrap lg:px-12">
          <Link
            href="/"
            className="shrink-0"
            aria-label="TEYWET VENTURES home"
          >
            <TeywetLogo size={40} />
          </Link>

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-5 xl:flex"
          >
            <Link href="/" className={linkClass}>
              Home
            </Link>
            <details className="group relative">
            <summary
              className={`${linkClass} flex cursor-pointer list-none items-center gap-1`}
            >
              Departments
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                className="h-4 w-4"
                fill="none"
              >
                <path
                  d="m4 6 4 4 4-4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
              </svg>
            </summary>
            <DepartmentLinks />
            </details>
            <Link
              href="/teta"
              className="inline-flex items-center gap-2 rounded-full bg-amber/15 px-3 py-1.5 text-sm font-bold text-amber-800 transition-colors hover:bg-amber/25"
            >
              TETA Academy
              <span className="rounded-full bg-amber px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-navy">
                Academy
              </span>
            </Link>
            <Link href="/projects" className={linkClass}>
              Projects &amp; Portfolio
            </Link>
            <Link href="/about" className={linkClass}>
              About Us
            </Link>
            <Link href="/contact" className={linkClass}>
              Contact
            </Link>
          </nav>

          <div className="ml-auto flex items-center gap-3 xl:ml-0">
            <Link
              href="/quote"
              className="inline-flex min-h-11 items-center justify-center rounded bg-amber px-4 py-2.5 text-xs font-extrabold uppercase tracking-wide text-navy transition-colors hover:bg-amber-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber sm:px-5 sm:text-sm"
            >
              Request a Quote
            </Link>
            <details className="group relative xl:hidden">
              <summary
                aria-label="Toggle navigation menu"
                className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded border border-slate-300 text-navy hover:bg-surface"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-6 w-6 group-open:hidden"
                  fill="none"
                >
                  <path
                    d="M4 7h16M4 12h16M4 17h16"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                </svg>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="hidden h-6 w-6 group-open:block"
                  fill="none"
                >
                  <path
                    d="m6 6 12 12M18 6 6 18"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                </svg>
              </summary>
              <nav
                aria-label="Mobile navigation"
                className="absolute right-0 top-full z-30 mt-3 max-h-[75vh] w-[min(90vw,24rem)] overflow-y-auto rounded-md border border-slate-200 bg-white p-4 shadow-xl"
              >
                <div className="grid gap-1">
                  <Link
                    href="/"
                    className="rounded px-3 py-3 text-sm font-semibold text-navy hover:bg-surface"
                  >
                    Home
                  </Link>
                  <details className="px-3 py-2">
                    <summary className="cursor-pointer text-sm font-semibold text-navy">
                      Departments
                    </summary>
                    <DepartmentLinks mobile />
                  </details>
                  <Link
                    href="/teta"
                    className="rounded px-3 py-3 text-sm font-bold text-amber-800 hover:bg-amber/10"
                  >
                    TETA Academy
                  </Link>
                  <Link
                    href="/projects"
                    className="rounded px-3 py-3 text-sm font-semibold text-navy hover:bg-surface"
                  >
                    Projects &amp; Portfolio
                  </Link>
                  <Link
                    href="/about"
                    className="rounded px-3 py-3 text-sm font-semibold text-navy hover:bg-surface"
                  >
                    About Us
                  </Link>
                  <Link
                    href="/contact"
                    className="rounded px-3 py-3 text-sm font-semibold text-navy hover:bg-surface"
                  >
                    Contact
                  </Link>
                </div>
              </nav>
            </details>
          </div>
        </div>
      </div>
    </header>
  );
}
