import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const navigation = [
  { label: "Our Approach", href: "/#journey" },
  { label: "Solutions", href: "/services" },
  { label: "Our Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/#contact" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-[#05080d] text-white">
      <div className="mes-container">
        <div className="grid gap-10 py-12 md:grid-cols-[1.2fr_0.7fr_1fr] md:gap-10 lg:py-16">
          <div>
            <Link href="/" aria-label="MES Solutions home" className="inline-flex">
              <Image src="/images/mes-logo.svg" alt="" width={155} height={51} unoptimized className="h-auto w-[145px]" />
            </Link>
            <p className="mt-5 max-w-xs text-base font-medium leading-7 text-white/80">Technology that fits the way you work.</p>
            <p className="mt-3 text-sm leading-6 text-white/65">Gulfport, Mississippi · Available nationwide</p>
          </div>
          <nav aria-label="Footer navigation" className="flex flex-col items-start gap-3">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href} className="text-sm font-medium text-white/75 hover:text-blue-300">{item.label}</Link>
            ))}
          </nav>
          <div className="flex flex-col items-start gap-3 text-sm text-white/75">
            <a href="mailto:michael@mes-solutions.dev" className="break-all hover:text-blue-300">michael@mes-solutions.dev</a>
            <a href="tel:+16019095858" className="hover:text-blue-300">(601) 909-5858</a>
            <a href="https://www.linkedin.com/in/michael-sullivan-92990ba2" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-blue-300">LinkedIn <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" /></a>
            <a href="https://github.com/mesem24-rgb" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-blue-300">GitHub <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" /></a>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 py-5 text-xs text-white/65">
          <div className="flex items-center gap-3"><span>© {new Date().getFullYear()} MES Solutions</span><Image src="/icons/ichthus-footer-mark.png" alt="" width={28} height={14} className="h-auto w-7 opacity-40" /></div>
          <span>Meaningful. Empowering. Solutions.</span>
        </div>
      </div>
    </footer>
  );
}
