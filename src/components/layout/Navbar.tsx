"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, Share2, X } from "lucide-react";
import { trackClarityEvent } from "@/lib/clarity";

const navigationItems = [
  { label: "Our Approach", href: "/#journey" },
  { label: "Solutions", href: "/services" },
  { label: "Our Work", href: "/work" },
  { label: "About", href: "/about" },
];

export function Navbar() {
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isJourneyActive, setIsJourneyActive] = useState(false);
  const [shareStatus, setShareStatus] = useState("");

  useEffect(() => {
    const update = () => setIsScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;
    const section = document.getElementById("journey");
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsJourneyActive(entry.isIntersecting),
      { rootMargin: "-20% 0px -55% 0px" },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    function onResize(event: MediaQueryListEvent) {
      if (event.matches && dialogRef.current?.open) dialogRef.current.close();
    }
    desktop.addEventListener("change", onResize);
    return () => desktop.removeEventListener("change", onResize);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previousOverflow; };
  }, [isMenuOpen]);

  function closeMenu() {
    if (dialogRef.current?.open) dialogRef.current.close();
  }

  function isActive(href: string) {
    return href === "/#journey"
      ? pathname === "/" && isJourneyActive
      : pathname === href || pathname.startsWith(`${href}/`);
  }

  async function handleShare() {
    try {
      const shareData = {
        title: "MES Solutions | Business Technology & Consulting",
        text: "Technology that fits the way you work.",
        url: window.location.href,
      };
      if (navigator.share) await navigator.share(shareData);
      else {
        await navigator.clipboard.writeText(shareData.url);
        setShareStatus("Website link copied.");
      }
      trackClarityEvent("website_shared");
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      setShareStatus("Unable to share the website.");
    }
  }

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${isScrolled ? "border-white/10 bg-[#070b12]/95 backdrop-blur-xl" : "border-transparent bg-[#070b12]/40"}`}>
      <div className={`mes-container flex items-center justify-between gap-4 transition-[height] duration-300 ${isScrolled ? "h-16" : "h-20"}`}>
        <Link href="/" aria-label="MES Solutions home" className="group flex shrink-0 items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/mes-logo.svg" alt="" width={400} height={132} className={`block h-auto transition-all duration-300 group-hover:drop-shadow-[0_0_10px_rgba(0,114,227,.3)] ${isScrolled ? "w-[110px] sm:w-[125px]" : "w-[130px] sm:w-[155px]"}`} />
        </Link>
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
          {navigationItems.map(({ label, href }) => {
            const active = isActive(href);
            return <Link key={href} href={href} aria-current={active ? (href.includes("#") ? "location" : "page") : undefined} className={`relative py-3 text-sm font-semibold transition-colors hover:text-white ${active ? "text-white after:absolute after:inset-x-0 after:bottom-1 after:h-px after:bg-blue-400" : "text-white/75"}`}>{label}</Link>;
          })}
        </nav>
        <div className="flex shrink-0 items-center gap-3">
          <div className="hidden sm:block"><Link href="/#contact" onClick={() => trackClarityEvent("contact_clicked")} className="mes-button mes-button-secondary">Let&apos;s talk <ArrowUpRight aria-hidden="true" className="h-4 w-4" /></Link></div>
          <button ref={menuButtonRef} type="button" aria-haspopup="dialog" aria-controls="mobile-navigation" aria-expanded={isMenuOpen} aria-label="Open navigation menu" onClick={() => { dialogRef.current?.showModal(); setIsMenuOpen(true); setShareStatus(""); }} className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white lg:hidden">
            <Menu aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        id="mobile-navigation"
        aria-label="Navigation menu"
        onClose={() => {
          setIsMenuOpen(false);
          if (!window.matchMedia("(min-width: 1024px)").matches) menuButtonRef.current?.focus();
        }}
        className="fixed inset-0 m-0 h-[100dvh] max-h-none w-screen max-w-none overflow-y-auto bg-[#070b12] p-0 text-white backdrop:bg-[#070b12]"
      >
        <div className="mes-container flex min-h-full flex-col pb-8">
          <div className="flex h-20 items-center justify-between">
            <Link href="/" aria-label="MES Solutions home" onClick={closeMenu}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/mes-logo.svg" alt="" width={130} height={43} className="h-auto w-[130px]" />
            </Link>
            <button type="button" aria-label="Close navigation menu" onClick={closeMenu} className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white"><X aria-hidden="true" className="h-5 w-5" /></button>
          </div>
          <nav aria-label="Mobile navigation" className="mt-8 flex flex-col divide-y divide-white/10 border-y border-white/10">
            {navigationItems.map(({ label, href }) => (
              <Link key={href} href={href} onClick={closeMenu} aria-current={isActive(href) ? (href.includes("#") ? "location" : "page") : undefined} className="flex items-center justify-between gap-4 py-6 text-2xl font-semibold tracking-tight text-white/85 hover:text-blue-300">
                {label}<ArrowUpRight aria-hidden="true" className="h-5 w-5 text-blue-300" />
              </Link>
            ))}
          </nav>
          <div className="mt-auto pt-9">
            <Link href="/#contact" onClick={() => { closeMenu(); trackClarityEvent("contact_clicked"); }} className="mes-button mes-button-primary flex w-full">Start a conversation <ArrowUpRight aria-hidden="true" className="h-4 w-4" /></Link>
            <button type="button" onClick={handleShare} className="mes-button mes-button-secondary mt-3 flex w-full">Share this website <Share2 aria-hidden="true" className="h-4 w-4" /></button>
            {shareStatus && <p role="status" className="mt-3 text-sm text-white/75">{shareStatus}</p>}
          </div>
        </div>
      </dialog>
    </header>
  );
}
