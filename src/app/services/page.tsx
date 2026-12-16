import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight, ArrowUpRight, Compass, ClipboardList, Workflow, Blocks, Globe2, Check,
} from "lucide-react";
import { SiteFrame } from "@/components/layout/SiteFrame";

const description = "Business technology consulting, project management, systems analysis, software implementation, custom development, and digital optimization in Gulfport, Mississippi and nationwide.";

export const metadata: Metadata = {
  title: "Business Technology Consulting & Software | Gulfport, MS",
  description,
  alternates: { canonical: "/services" },
  openGraph: { title: "Business Technology Consulting | MES Solutions", description, url: "/services", type: "website" },
  twitter: { card: "summary_large_image", title: "Business Technology Consulting | MES Solutions", description },
};

const capabilities = [
  {
    icon: Compass,
    title: "Business & technology consulting",
    description: "Make informed decisions before you commit to new technology. Get clear priorities, requirements, and recommendations.",
    details: "Technology assessments · Business analysis · Software selection",
  },
  {
    icon: ClipboardList,
    title: "Technical project management",
    description: "Move technology projects forward with clear expectations, a shared plan, and accountable delivery.",
    details: "Project planning · Vendor coordination · Implementation oversight",
  },
  {
    icon: Workflow,
    title: "Systems & workflow improvement",
    description: "Make your business easier to run by reducing manual work and connecting the tools your team already uses.",
    details: "Systems analysis · Integration · Workflow automation",
  },
  {
    icon: Blocks,
    title: "Software development & implementation",
    description: "Select, configure, or build software around your actual requirements, with practical support for adoption.",
    details: "Custom software · CRM systems · Portals · Software implementation",
  },
  {
    icon: Globe2,
    title: "Digital growth & optimization",
    description: "Make it easier for customers to discover your business, understand your value, and take the next step.",
    details: "Websites · SEO & AI search visibility · Performance · Accessibility",
  },
];

const assessmentDeliverables = [
  "A review of your current systems and priority workflows",
  "Clear findings and practical recommendations",
  "A prioritized roadmap, including estimated effort and investment",
];

const process = [
  { title: "Understand", text: "Learn your objectives, constraints, and how the work happens today." },
  { title: "Plan", text: "Evaluate options, define requirements, and agree on priorities and scope." },
  { title: "Deliver", text: "Implement the agreed solution, verify progress, and refine where needed." },
];

const schema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://www.mes-solutions.dev/services#service",
  name: "Business Technology Consulting & Software Solutions",
  serviceType: capabilities.map(({ title }) => title),
  provider: {
    "@type": "Organization",
    "@id": "https://www.mes-solutions.dev/#organization",
    name: "MES Solutions",
    url: "https://www.mes-solutions.dev",
  },
  areaServed: [
    { "@type": "City", name: "Gulfport" },
    { "@type": "AdministrativeArea", name: "Mississippi Gulf Coast" },
    { "@type": "Country", name: "United States" },
  ],
  description,
  url: "https://www.mes-solutions.dev/services",
};

export default function ServicesPage() {
  return (
    <SiteFrame>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <main id="main-content" className="min-h-screen bg-[#070b12] pt-20 text-white">
        <section className="mes-editorial-section relative overflow-hidden">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_0%,rgba(37,99,235,.12),transparent_64%)]" />
          <div className="mes-container relative grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-20">
            <div>
              <p className="mes-eyebrow"><span className="mes-accent-dot" /> Business technology solutions</p>
              <h1 className="mes-page-heading mt-6 max-w-[12ch]">Better systems. <span className="mes-accent-text">Better business.</span></h1>
            </div>
            <div className="max-w-lg">
              <p className="mes-body-large">From choosing the right technology to improving what you already have, MES helps you solve business problems and put practical solutions to work.</p>
              <Link href="/#contact" className="mes-button mes-button-primary mt-7">Start a conversation <ArrowUpRight aria-hidden="true" className="h-4 w-4" /></Link>
            </div>
          </div>
        </section>

        <section aria-labelledby="capabilities-heading" className="mes-editorial-section border-t border-white/10">
          <div className="mes-container">
            <h2 id="capabilities-heading" className="mes-editorial-heading max-w-[16ch]">Expertise where you need it.</h2>
            <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
              {capabilities.map(({ icon: Icon, title, description, details }) => (
                <article key={title} className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4 py-7 sm:grid-cols-[auto_minmax(0,0.8fr)_minmax(0,1.2fr)] sm:gap-6 lg:gap-10 lg:py-9">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-blue-400/25 bg-blue-500/8 text-blue-300">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </div>
                  <h3 className="max-w-[25ch] text-xl font-semibold leading-tight tracking-[-0.035em] text-white pt-1 lg:text-2xl">{title}</h3>
                  <div className="col-span-2 sm:col-span-1">
                    <p className="max-w-xl text-base leading-7 text-white/75">{description}</p>
                    <p className="mt-3 text-sm leading-6 text-blue-200/85">{details}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="assessment" aria-labelledby="assessment-heading" className="mes-editorial-section border-t border-white/10 bg-[#101827]">
          <div className="mes-container grid items-start gap-10 lg:grid-cols-[1fr_0.9fr] lg:gap-24">
            <div>
              <p className="mes-eyebrow"><span className="mes-accent-dot" /> Business &amp; technology assessment</p>
              <h2 id="assessment-heading" className="mes-editorial-heading mt-5 max-w-[13ch]">Know what your business needs.</h2>
              <p className="mt-6 max-w-lg text-base leading-7 text-white/75">Not every problem needs new software. A focused assessment helps you understand what is holding the business back and decide where technology can create value.</p>
              <Link href="/?path=clarify&focus=process#contact" className="mes-button mes-button-primary mt-7">Discuss an assessment <ArrowRight aria-hidden="true" className="h-4 w-4" /></Link>
            </div>
            <div className="rounded-xl border border-white/12 bg-[#0a101b] p-6 sm:p-9">
              <h3 className="text-xl font-semibold text-white">What you receive</h3>
              <ul className="mt-4 divide-y divide-white/10">
                {assessmentDeliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3 py-5 text-base leading-7 text-white/75">
                    <Check aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-blue-300" />{item}
                  </li>
                ))}
              </ul>
              <p className="border-t border-white/10 pt-5 text-sm leading-6 text-white/65">A standalone engagement. You decide who implements the recommendations.</p>
            </div>
          </div>
        </section>

        <section aria-labelledby="process-heading" className="mes-editorial-section border-t border-white/10">
          <div className="mes-container">
            <div className="grid gap-5 lg:grid-cols-[1fr_0.75fr] lg:items-end lg:gap-20">
              <h2 id="process-heading" className="mes-editorial-heading max-w-[14ch]">Clear direction at every stage.</h2>
              <p className="max-w-lg text-base leading-7 text-white/70">A collaborative process with visible decisions, agreed scope, and practical outcomes.</p>
            </div>
            <ol className="mt-10 grid gap-0 border-y border-white/10 md:grid-cols-3 md:divide-x md:divide-white/10">
              {process.map((step, index) => (
                <li key={step.title} className="border-b border-white/10 py-6 last:border-b-0 md:border-b-0 md:px-7 md:py-8 md:first:pl-0 md:last:pr-0">
                  <span className="font-mono text-sm text-blue-300">{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="mt-3 text-2xl font-semibold tracking-tight">{step.title}</h3>
                  <p className="mt-3 max-w-xs text-sm leading-6 text-white/75">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="technology-partnerships" aria-labelledby="partnership-heading" className="mes-editorial-section border-t border-white/10 bg-[#101827]">
          <div className="mes-container grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-20">
            <div>
              <p className="mes-eyebrow"><span className="mes-accent-dot" /> Ongoing technology partnerships</p>
              <h2 id="partnership-heading" className="mes-editorial-heading mt-5 max-w-[15ch]">Technology leadership without the full-time overhead.</h2>
            </div>
            <div>
              <p className="max-w-lg text-base leading-7 text-white/75">A dedicated partner for software decisions, project oversight, workflow improvements, and planned implementation support. Choose a level of involvement that fits your business.</p>
              <ul className="mt-6 divide-y divide-white/10 border-y border-white/10">
                <li className="py-3 text-sm text-white/80">Technology advice &amp; planning</li>
                <li className="py-3 text-sm text-white/80">Ongoing systems &amp; workflow improvement</li>
                <li className="py-3 text-sm text-white/80">Fractional technology management</li>
              </ul>
              <Link href="/?path=clarify&focus=partnership#contact" className="mes-button mes-button-secondary mt-7">Discuss a partnership <ArrowUpRight aria-hidden="true" className="h-4 w-4" /></Link>
            </div>
          </div>
        </section>

        <section className="mes-editorial-section border-t border-white/10">
          <div className="mes-container flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <h2 className="mes-editorial-heading max-w-[16ch]">What could work better for your business?</h2>
            <Link href="/#contact" className="mes-button mes-button-primary">Let&apos;s talk <ArrowRight aria-hidden="true" className="h-4 w-4" /></Link>
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}
