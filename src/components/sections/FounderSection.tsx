import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type FounderSectionProps = { compact?: boolean };

export function FounderSection({ compact = false }: FounderSectionProps) {
  return (
    <section aria-labelledby="founder-heading" className="mes-editorial-section relative overflow-hidden border-y border-white/10 bg-[#111820]">
      <div className="mes-container grid items-center gap-9 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-20">
        <div className={`relative mx-auto w-full overflow-hidden rounded-xl border border-white/10 bg-black lg:mx-0 ${compact ? "max-w-[270px]" : "max-w-[380px]"}`}>
          <div className="relative aspect-[3/4]">
            <Image
              src="/images/MESheadshotBlueEyes.png"
              alt="Michael Sullivan, founder of MES Solutions"
              fill
              sizes={compact ? "(min-width: 1024px) 270px, 80vw" : "(min-width: 1024px) 380px, 80vw"}
              className="object-cover object-top"
            />
          </div>
        </div>
        <div>
          <p className="mes-eyebrow"><span className="mes-accent-dot" /> Michael Sullivan · Founder</p>
          <h2 id="founder-heading" className="mes-editorial-heading mt-5 max-w-[17ch]">Business experience.<br /><span className="mes-accent-text">Technical execution.</span></h2>
          <p className="mt-6 max-w-xl text-base leading-8 text-white/75">
            Before building software, I spent more than 20 years leading teams, managing operations, and solving real business challenges. That perspective shapes how I help businesses choose and implement technology today.
          </p>
          {!compact && (
            <p className="mt-4 max-w-xl text-base leading-8 text-white/75">
              My background in retail leadership and recruiting taught me how people, processes, and technology intersect. With MES, I bring that operational experience directly into technology consulting, project delivery, and software development.
            </p>
          )}
          <Link href={compact ? "/about" : "/#contact"} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-300 hover:text-white">
            {compact ? "Meet the founder" : "Talk with Michael"} <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
