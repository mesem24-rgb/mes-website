import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteFrame } from "@/components/layout/SiteFrame";
import { FeaturedWork } from "@/components/sections/FeaturedWork";

const description = "Explore MES Solutions client engagements and product projects, including business systems, recruiting software, website optimization, and digital implementation.";

export const metadata: Metadata = {
  title: "Our Work | Business Technology & Software",
  description,
  alternates: { canonical: "/work" },
  openGraph: { title: "Our Work | MES Solutions", description, url: "/work", type: "website" },
  twitter: { card: "summary_large_image", title: "Our Work | MES Solutions", description },
};

export default function WorkPage() {
  return (
    <SiteFrame>
      <main id="main-content" className="min-h-screen bg-[#070b12] pt-20 text-white">
        <section className="mes-editorial-section">
          <div className="mes-container grid gap-7 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-20">
            <h1 className="mes-page-heading max-w-[13ch]">Different problems. <span className="mes-accent-text">Different solutions.</span></h1>
            <p className="mes-body-large max-w-lg">Explore the business needs behind our work, the solutions we developed, and the technology decisions that shaped them.</p>
          </div>
        </section>
        <FeaturedWork />
        <section className="mes-editorial-section border-t border-white/10 bg-[#101827]">
          <div className="mes-container flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <h2 className="mes-editorial-heading max-w-[16ch]">Let&apos;s find what works for yours.</h2>
            <Link href="/#contact" className="mes-button mes-button-primary">Start a conversation <ArrowRight aria-hidden="true" className="h-4 w-4" /></Link>
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}
