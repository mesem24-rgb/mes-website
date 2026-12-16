import type { Metadata } from "next";
import { ClientCaseStudy } from "@/components/sections/ClientCaseStudy";

export const metadata: Metadata = {
  title: "Budnick Health Insurance | Website Strategy & Implementation",
  description: "A business website project for an independent health insurance professional, designed around accessible service information and clear contact pathways.",
  alternates: { canonical: "/work/budnick-health-insurance" },
  openGraph: { title: "Budnick Health Insurance | MES Solutions", description: "A responsive website designed around clear information and customer engagement.", url: "/work/budnick-health-insurance", type: "article" },
};

export default function BudnickCaseStudy() {
  return (
    <ClientCaseStudy
      name="Budnick Health Insurance"
      category="Digital strategy · Client project"
      heading="Helping visitors understand their options and take the next step."
      challenge="An independent insurance professional needed a professional online presence that made health and Medicare insurance service information easier to find and gave prospective clients a clear way to get in touch."
      approach="MES designed and developed a responsive website with an emphasis on understandable service information, a straightforward navigation structure, and a clear contact experience."
      contributions={[
        "Client discovery and website planning",
        "Responsive website design and development",
        "Clear service information and contact pathways",
        "Analytics implementation",
      ]}
      website="https://budnickhealth.com/"
    />
  );
}
