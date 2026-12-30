import Link from "next/link";
import { Button } from "@/components/ui/button";
import { TetaLogo } from "@/components/ui/BrandLogos";

const academyLinks = [
  { href: "/teta", label: "Academy Home" },
  { href: "/teta/courses", label: "Course Catalog" },
  { href: "/teta/verify", label: "Verify Certificate" },
];

export function TetaNavigation() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-6 py-4 sm:px-10 lg:px-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3 sm:gap-4">
            <Link
              href="/teta"
              className="min-w-0"
              aria-label="TETA Academy home"
            >
              <TetaLogo size={44} />
            </Link>
          </div>
          <Button
            href="/teta/login"
            className="min-h-10 px-4 py-2 text-xs sm:text-sm"
          >
            Student Portal Login
          </Button>
        </div>
        <nav
          aria-label="TETA navigation"
          className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-slate-100 pt-3"
        >
          {academyLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-xs font-semibold text-slate-600 transition-colors hover:text-amber-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber sm:text-sm"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/"
            className="text-xs font-semibold text-slate-500 transition-colors hover:text-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber sm:ml-auto sm:text-sm"
          >
            TEYWET VENTURES
          </Link>
        </nav>
      </div>
    </header>
  );
}
