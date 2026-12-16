import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ChoiceExperience } from "@/components/layout/ChoiceExperience";
import { Hero } from "@/components/sections/Hero";
import { FeaturedWorkPreview } from "@/components/sections/FeaturedWorkPreview";
import { FounderSection } from "@/components/sections/FounderSection";
import { TechnologyPartnership } from "@/components/sections/TechnologyPartnership";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="relative min-h-screen overflow-hidden bg-[#070b12] text-white">
        <Hero />
        <ChoiceExperience />
        <FeaturedWorkPreview />
        <FounderSection compact />
        <TechnologyPartnership />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
