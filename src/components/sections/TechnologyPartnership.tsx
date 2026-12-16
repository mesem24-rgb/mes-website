import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function TechnologyPartnership() {
  return (
    <section aria-labelledby="partnership-heading" className="mes-editorial-section border-t border-white/10">
      <div className="mes-container">
        <div className="relative grid items-center gap-8 overflow-hidden rounded-xl border border-blue-400/20 bg-[#101b2b] p-7 sm:p-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14 lg:p-14">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_100%_5%,rgba(59,130,246,.14),transparent_65%)]" />
          <div className="relative">
            <p className="mes-eyebrow"><span className="mes-accent-dot" /> Ongoing technology partnerships</p>
            <h2 id="partnership-heading" className="mes-editorial-heading mt-5 max-w-[15ch]">Your technology partner.<br /><span className="mes-accent-text">Not just your developer.</span></h2>
          </div>
          <div className="relative">
            <p className="max-w-md text-base leading-7 text-white/75">Get ongoing guidance, project oversight, and help improving the systems you rely on — without hiring a full-time technology manager.</p>
            <Link href="/services#technology-partnerships" className="mes-button mes-button-secondary mt-6">Explore partnerships <ArrowUpRight aria-hidden="true" className="h-4 w-4" /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
