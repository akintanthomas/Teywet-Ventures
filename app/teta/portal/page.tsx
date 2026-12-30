import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "TETA Student Portal",
  description: "Contact TETA for student portal access.",
};

export default function TetaPortalPage() {
  redirect("/teta/login");
}
