import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ArrowRight } from "lucide-react";

export type ClientCaseStudyProps = {
  name: string;
  category: string;
  heading: string;
  challenge: string;
  approach: string;
  contributions: string[];
  website: string;
};

export function ClientCaseStudy({ name, category, heading, challenge, approach, contributions, website }: ClientCaseStudyProps) {
  return (
    <main id="main-content" className="min-h-screen bg-[#070b12] text-white">
      <section className="mes-editorial-section">
        <div className="mes-container">
          <Link href="/work#featured-work" className="inline-flex items-center gap-2 text-sm font-semibold text-white/75 hover:text-blue-300"><ArrowLeft aria-hidden="true" className="h-4 w-4" /> Back to our work</Link>
          <p className="mes-eyebrow mt-10"><span className="mes-accent-dot" /> {category}</p>
          <h1 className="mes-page-heading mt-5 max-w-[18ch]">{name}</h1>
          <p className="mt-5 max-w-3xl text-2xl font-medium leading-tight tracking-tight text-blue-200 sm:text-4xl">{heading}</p>
          <a href={website} target="_blank" rel="noopener noreferrer" className="mes-button mes-button-secondary mt-8">Visit the client website <ArrowUpRight aria-hidden="true" className="h-4 w-4" /></a>
        </div>
      </section>
      <section aria-label="Challenge and approach" className="mes-editorial-section border-t border-white/10">
        <div className="mes-container grid gap-12 lg:grid-cols-2 lg:gap-24">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">The business need</h2>
            <p className="mt-4 max-w-xl text-base leading-8 text-white/75">{challenge}</p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">The MES approach</h2>
            <p className="mt-4 max-w-xl text-base leading-8 text-white/75">{approach}</p>
          </div>
        </div>
      </section>
      <section aria-labelledby="contributions-heading" className="mes-editorial-section border-t border-white/10 bg-[#101827]">
        <div className="mes-container grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <h2 id="contributions-heading" className="mes-editorial-heading max-w-[12ch]">Work delivered.</h2>
          <ul className="divide-y divide-white/10 border-y border-white/10">
            {contributions.map((contribution) => <li key={contribution} className="py-5 text-base leading-7 text-white/80">{contribution}</li>)}
          </ul>
        </div>
      </section>
      <section className="mes-editorial-section border-t border-white/10">
        <div className="mes-container flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <h2 className="mes-editorial-heading max-w-[15ch]">What do you want to improve?</h2>
          <Link href="/#contact" className="mes-button mes-button-primary">Start a conversation <ArrowRight aria-hidden="true" className="h-4 w-4" /></Link>
        </div>
      </section>
    </main>
  );
}
