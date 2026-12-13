import type { Metadata } from "next";
import { RequirementPage } from "@/components/RequirementPage";
import { outPatient } from "@/lib/content";

export const metadata: Metadata = { title: "Out-patient – Chinese General Hospital" };

export default function Page() {
  return <RequirementPage req={outPatient} />;
}
