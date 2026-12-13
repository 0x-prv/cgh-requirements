import type { Metadata } from "next";
import { RequirementPage } from "@/components/RequirementPage";
import { promissory } from "@/lib/content";

export const metadata: Metadata = { title: "Promissory Note – Chinese General Hospital" };

export default function Page() {
  return <RequirementPage req={promissory} />;
}
