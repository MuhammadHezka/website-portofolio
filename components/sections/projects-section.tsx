import { ExternalLink, Github } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { Reveal } from "@/components/ui/reveal";
import { projects } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const sizeClasses = {
  large: "md:col-span-4 md:row-span-2",
  wide: "md:col-span-2 md:row-span-1",
  tall: "md:col-span-3 md:row-span-2",
  small: "md:col-span-3 md:row-span-1"
};

export function ProjectsSection() {
  return (
    <section id="projects" className="section-spacing">
      <div className="section-shell">
        <Reveal>
          <p className="section-eyebrow">Projects</p>
          <h2 className="section-title text-balance">
            Selected work built like digital objects.
          </h2>
        </Reveal>

        <div className="mt-16 grid auto-rows-[420px] grid-cols-1 gap-6 md:grid-cols-6">
          {projects.map((project, index) => (
            <Reveal
              key={project.title}
              delay={index * 0.08}
              direction="right"
              className={cn(sizeClasses[project.size])}
            >
              <GlassCard className="group flex h-full flex-col justify-between overflow-hidden p-4 md:p-5">
                <div className="relative aspect-[16/10] min-h-0 overflow-hidden rounded-[20px]">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 92vw, 50vw"
                    data-image-reveal
                    className="object-cover transition duration-[800ms] ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                </div>
                <div className="pt-6">
                  <p className="text-[13px] font-medium text-accent">{project.category}</p>
                  <h3 className="mt-2 text-[30px] font-[650] leading-tight tracking-[-0.03em] md:text-[34px]">
                    {project.title}
                  </h3>
                  <p className="mt-3 line-clamp-2 text-base leading-[1.7] text-muted/75">{project.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex h-[30px] items-center rounded-full border border-line bg-foreground/5 px-3 text-[13px] font-medium text-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6 flex gap-3">
                    <Button asChild className="h-11 px-[22px]">
                      <a href={project.liveUrl}>
                        <ExternalLink size={16} /> Live Demo
                      </a>
                    </Button>
                    <Button asChild variant="ghost" className="h-11 px-[22px]">
                      <a href={project.githubUrl}>
                        <Github size={16} /> Github
                      </a>
                    </Button>
                  </div>
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
