import type { Metadata } from "next";
import { RequirementPage } from "@/components/RequirementPage";
import { inPatient } from "@/lib/content";

export const metadata: Metadata = { title: "In-patient – Chinese General Hospital" };

export default function Page() {
  return <RequirementPage req={inPatient} />;
}
