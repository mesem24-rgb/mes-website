import type { Metadata } from "next";
import { ClientCaseStudy } from "@/components/sections/ClientCaseStudy";

export const metadata: Metadata = {
  title: "JW Chain Contractors | Website Modernization",
  description: "MES Solutions' work to improve the accessibility, performance, technical SEO, and analytics of an existing construction company website.",
  alternates: { canonical: "/work/jw-chain-contractors" },
  openGraph: { title: "JW Chain Contractors | MES Solutions", description: "An existing website modernization and digital optimization engagement.", url: "/work/jw-chain-contractors", type: "article" },
};

export default function JWChainCaseStudy() {
  return (
    <ClientCaseStudy
      name="JW Chain Contractors"
      category="Digital modernization · Client engagement"
      heading="Making an existing website more accessible and effective."
      challenge="The civil construction business needed to improve an established WordPress website, including accessibility, performance, visibility in search, and the ability to understand visitor activity."
      approach="MES prioritized improvements to the existing website rather than automatically replacing it. The engagement combined technical assessment, accessibility remediation, content and SEO improvements, performance optimization, and analytics configuration."
      contributions={[
        "Keyboard navigation and accessibility improvements",
        "Technical performance review and optimization",
        "Service page content and search optimization",
        "Analytics and lead-conversion tracking configuration",
      ]}
      website="https://jwchaincontractors.com/"
    />
  );
}
