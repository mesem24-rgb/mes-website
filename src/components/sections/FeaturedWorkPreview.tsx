import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { budnickProject, compassProject, jwChainProject, type ProjectSummary } from "@/lib/projects";

export function ProjectCard({ project }: { project: ProjectSummary }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-white/12 bg-[#0c1420] transition-colors hover:border-blue-400/40">
      {project.image && (
        <div className="relative aspect-[2/1] overflow-hidden border-b border-white/10 bg-[#101a29]">
          <Image
            src={project.image}
            alt={project.imageAlt ?? project.name}
            fill
            sizes="(min-width: 1024px) 55vw, 92vw"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transform-none"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <p className="text-xs font-medium leading-5 text-blue-200/85">{project.category}</p>
        <h3 className="mt-3 text-xl font-semibold tracking-tight text-white sm:text-2xl">{project.name}</h3>
        <p className="mt-2 text-lg font-medium leading-snug text-white/90">{project.heading}</p>
        <p className="mt-3 text-sm leading-6 text-white/72">{project.summary}</p>
        <TrackedLink href={project.href} eventName={`${project.name.toLowerCase().replace(/[^a-z0-9]+/g, "_")}_case_study_clicked`} ariaLabel={`View ${project.name} case study`} className="mt-auto inline-flex w-fit items-center gap-2 pt-6 text-sm font-semibold text-blue-300 hover:text-white">
          View case study <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </TrackedLink>
      </div>
    </article>
  );
}

export function FeaturedWorkPreview() {
  return (
    <section id="featured-work" aria-labelledby="featured-work-heading" className="mes-editorial-section relative border-t border-white/10 bg-[#0a101a]">
      <div className="mes-container">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="mes-eyebrow"><span className="mes-accent-dot" /> Selected client work</p>
            <h2 id="featured-work-heading" className="mes-editorial-heading mt-5 max-w-[17ch]">Real businesses. Practical solutions.</h2>
          </div>
          <Link href="/work" className="inline-flex items-center gap-2 text-sm font-semibold text-white/80 hover:text-blue-300">
            Explore our work <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-9 grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
          <ProjectCard project={compassProject} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 lg:grid-rows-2">
            <ProjectCard project={jwChainProject} />
            <ProjectCard project={budnickProject} />
          </div>
        </div>
      </div>
    </section>
  );
}
