import Image from "next/image";

export default function Loading() {
  return (
    <main
      id="main-content"
      className="relative flex min-h-svh items-center justify-center overflow-hidden bg-[#070b12] px-6 text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,114,227,0.12),transparent_65%)]"
      />
      <div className="relative flex max-w-sm flex-col items-center gap-5 text-center">
        <Image
          src="/images/mes-logo.svg"
          alt="MES Solutions"
          width={400}
          height={132}
          loading="eager"
          unoptimized
          className="h-auto w-48 sm:w-56"
        />
        <p className="text-sm leading-relaxed text-white/80">
          Technology that fits the way you work.
        </p>
        <div
          aria-hidden="true"
          className="mt-3 h-0.5 w-20 overflow-hidden rounded-full bg-blue-400/20"
        >
          <div className="h-full w-1/2 rounded-full bg-[#298dff] motion-safe:animate-[mes-loading-travel_1.3s_ease-in-out_infinite]" />
        </div>
        <span role="status" className="sr-only">Loading MES Solutions</span>
      </div>
    </main>
  );
}
