import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { TetaNavigation } from "@/components/layout/teta-navigation";

export default function TetaDashboardLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <>
      <TetaNavigation />
      {children}
      <Footer />
    </>
  );
}
