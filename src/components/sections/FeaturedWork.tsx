import { ProjectCard } from "@/components/sections/FeaturedWorkPreview";
import { budnickProject, compassProject, jwChainProject, otherProjects } from "@/lib/projects";

export function FeaturedWork() {
  return (
    <section id="featured-work" aria-labelledby="featured-work-heading" className="mes-editorial-section scroll-mt-24 border-t border-white/10">
      <div className="mes-container">
        <h2 id="featured-work-heading" className="mes-editorial-heading">Client engagements</h2>
        <div className="mt-8 grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
          <ProjectCard project={compassProject} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 lg:grid-rows-2">
            <ProjectCard project={jwChainProject} />
            <ProjectCard project={budnickProject} />
          </div>
        </div>
        <h2 className="mes-editorial-heading mt-16">Product &amp; website projects</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {otherProjects.map((project) => <ProjectCard key={project.name} project={project} />)}
        </div>
      </div>
    </section>
  );
}
