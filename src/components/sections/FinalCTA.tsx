import { Suspense } from "react";
import { Mail, Phone } from "lucide-react";
import { InquiryForm } from "@/components/contact/InquiryForm";

export function FinalCTA() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="mes-editorial-section relative border-t border-white/10">
      <div className="mes-container grid gap-9 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-16">
        <div>
          <h2 id="contact-heading" className="mes-editorial-heading max-w-[13ch]">What&apos;s holding your business back?</h2>
          <p className="mt-6 max-w-lg text-base leading-7 text-white/75">Start with a free discovery conversation. Tell me what you want to accomplish, and we&apos;ll explore the right next step together.</p>
          <div className="mt-8 space-y-4 border-t border-white/10 pt-6">
            <a href="mailto:michael@mes-solutions.dev?subject=MES%20Inquiry" className="flex items-center gap-3 break-all text-sm text-white/80 hover:text-blue-300">
              <Mail aria-hidden="true" className="h-5 w-5 shrink-0 text-blue-300" /> michael@mes-solutions.dev
            </a>
            <a href="tel:+16019095858" className="flex items-center gap-3 text-sm text-white/80 hover:text-blue-300">
              <Phone aria-hidden="true" className="h-5 w-5 shrink-0 text-blue-300" /> (601) 909-5858
            </a>
          </div>
        </div>
        <Suspense fallback={<div className="min-h-[20rem] rounded-xl border border-white/10 bg-[#101827] p-6 text-white/70" role="status">Loading contact form…</div>}>
          <InquiryForm />
        </Suspense>
      </div>
    </section>
  );
}
