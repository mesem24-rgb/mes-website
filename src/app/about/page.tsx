import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FounderSection } from "@/components/sections/FounderSection";
import { SiteFrame } from "@/components/layout/SiteFrame";

const description = "Meet Michael Sullivan, founder of MES Solutions in Gulfport, Mississippi. More than 20 years of business leadership combined with technology consulting, software development, and implementation.";

export const metadata: Metadata = {
  title: "About Michael Sullivan | Business Technology Consulting",
  description,
  alternates: { canonical: "/about" },
  openGraph: { title: "About MES Solutions", description, url: "/about", type: "website" },
  twitter: { card: "summary_large_image", title: "About MES Solutions", description },
};

const principles = [
  { title: "Understand first.", text: "The best solution begins with the business problem, the people affected, and the outcomes that matter." },
  { title: "Recommend what makes sense.", text: "Sometimes the right answer is an existing tool or a simpler process, not new software." },
  { title: "Stay accountable.", text: "Work collaboratively, agree on scope, communicate clearly, and verify the solution against the need." },
];

export default function AboutPage() {
  return (
    <SiteFrame>
      <main id="main-content" className="min-h-screen bg-[#070b12] pt-20 text-white">
        <section className="mes-editorial-section">
          <div className="mes-container grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-20">
            <div>
              <p className="mes-eyebrow"><span className="mes-accent-dot" /> About MES Solutions</p>
              <h1 className="mes-page-heading mt-5 max-w-[14ch]">Business first. <span className="mes-accent-text">Technology with purpose.</span></h1>
            </div>
            <p className="mes-body-large max-w-lg">MES is an independent business technology consultancy in Gulfport, Mississippi, working with businesses locally and remotely.</p>
          </div>
        </section>
        <FounderSection />
        <section aria-labelledby="principles-heading" className="mes-editorial-section">
          <div className="mes-container grid gap-9 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <h2 id="principles-heading" className="mes-editorial-heading max-w-[11ch]">How I approach the work.</h2>
            <div className="divide-y divide-white/10 border-y border-white/10">
              {principles.map(({ title, text }) => (
                <article key={title} className="py-6">
                  <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
                  <p className="mt-3 max-w-xl text-base leading-7 text-white/75">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="mes-editorial-section border-t border-white/10 bg-[#101827]">
          <div className="mes-container flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <h2 className="mes-editorial-heading max-w-[16ch]">Bring the problem. Let&apos;s find the right direction.</h2>
            <Link href="/#contact" className="mes-button mes-button-primary">Let&apos;s talk <ArrowRight aria-hidden="true" className="h-4 w-4" /></Link>
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}
