import type { Metadata } from "next";
import { EuropassResumeView } from "@/components/EuropassResumeView";

export const metadata: Metadata = {
  title: "Curriculum Vitae / Résumé",
  description:
    "Interactive, live-synced Europass Curriculum Vitae & ATS Résumé generated directly from Harsh Aryan's portfolio.",
};

export default function ResumePage() {
  return <EuropassResumeView />;
}
