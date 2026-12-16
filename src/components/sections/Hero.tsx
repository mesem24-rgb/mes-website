import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { TrackedLink } from "@/components/analytics/TrackedLink";

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="relative flex min-h-[min(42rem,86svh)] items-center overflow-hidden pb-14 pt-28 lg:min-h-[min(58rem,94svh)] lg:pb-24 lg:pt-36">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_18%,rgba(37,99,235,0.12),transparent_65%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:linear-gradient(to_bottom,black,transparent_92%)]" />
      <div className="mes-container relative z-10">
        <p className="mes-eyebrow flex items-center gap-3">
          <span className="mes-accent-dot" />
          Meaningful. Empowering. Solutions.
        </p>
        <div className="mt-8 grid items-end gap-10 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,0.7fr)] lg:gap-12">
          <h1 id="hero-heading" className="text-[clamp(2.6rem,12.8vw,5.7rem)] sm:text-[clamp(3.75rem,8.8vw,5.7rem)] font-semibold leading-[0.96] tracking-[-0.07em] text-white lg:text-[clamp(4rem,7.1vw,7rem)]">
            <span className="block">Technology</span>
            <span className="block">that fits</span>
            <span className="block mes-accent-text">the way<br className="sm:hidden" /> you work.</span>
          </h1>
          <div className="max-w-md border-l border-blue-400/35 pl-5 sm:pl-7 lg:mb-1">
            <p className="text-[clamp(1.0625rem,1.7vw,1.25rem)] leading-relaxed text-white/75">
              Better decisions, simpler operations, and technology that works for your business. MES connects business consulting with practical software and implementation.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
              <TrackedLink href="/#journey" eventName="hero_cta_clicked" className="mes-button mes-button-primary">
                Find your starting point <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </TrackedLink>
              <Link href="/#contact" className="text-sm font-semibold text-white/80 transition-colors hover:text-blue-300">
                Let&apos;s talk
              </Link>
            </div>
          </div>
        </div>
      </div>
      <a href="#journey" className="absolute bottom-6 right-[var(--mes-container-padding)] hidden items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-white/65 hover:text-white xl:flex">
        Explore <ArrowDown aria-hidden="true" className="h-4 w-4" />
      </a>
    </section>
  );
}
