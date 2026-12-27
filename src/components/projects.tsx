import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProjectCard } from "@/components/project-card";
import { SectionHeader } from "@/components/ui/section-header";
import { Reveal } from "@/components/ui/reveal";
import { allowsEmbedding } from "@/lib/embed-check";
import type { Portfolio } from "@/lib/portfolio-schema";

const HOME_PROJECT_LIMIT = 4;

type ProjectsProps = {
  content: Portfolio["projects"];
  profile: Portfolio["profile"];
};

export async function ProjectList({
  items,
}: {
  items: Portfolio["projects"]["items"];
}) {
  // Check all live URLs in parallel; results are cached inside allowsEmbedding.
  const resolved = await Promise.all(
    items.map(async (project) => ({
      project,
      embeddable: project.liveUrl
        ? await allowsEmbedding(project.liveUrl)
        : false,
    })),
  );

  return (
    <div className="space-y-5">
      {resolved.map(({ project, embeddable }, index) => (
        <Reveal key={`${project.title}-${index}`}>
          <ProjectCard project={project} index={index} embeddable={embeddable} />
        </Reveal>
      ))}
    </div>
  );
}

export function ProjectsFooter({ content, profile }: ProjectsProps) {
  const github = profile.socials.find((social) => social.icon === "github");

  return (
    <Reveal delay={0.1}>
      <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border/70 pt-8 sm:flex-row sm:items-center">
        <p className="text-sm text-muted-foreground">{content.footerNote}</p>
        {github ? (
          <a
            href={github.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-foreground transition-colors hover:text-accent"
          >
            {content.githubLabel}
            <ArrowUpRight
              size={14}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        ) : null}
      </div>
    </Reveal>
  );
}

export const Projects = ({ content, profile }: ProjectsProps) => {
  const items = content.items.slice(0, HOME_PROJECT_LIMIT);

  return (
    <section id="projects" className="relative scroll-mt-24 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          index={content.header.index}
          label={content.header.label}
          title={
            <>
              {content.header.title}{" "}
              <span className="text-muted-foreground">
                {content.header.accent}
              </span>
            </>
          }
          description={content.header.description}
        />

        <ProjectList items={items} />
        <ProjectsFooter content={content} profile={profile} />

        <Reveal delay={0.15}>
          <div className="mt-10 flex justify-center">
            <Link
              href="/projects"
              className="group inline-flex items-center gap-3 rounded-full border border-border/80 bg-card/50 py-3.5 pl-6 pr-5 font-mono text-[10px] uppercase tracking-[0.18em] text-foreground backdrop-blur-xl transition-all duration-300 hover:border-accent/60 hover:bg-card hover:shadow-[0_0_36px_rgba(91,140,255,0.12)]"
            >
              See More
              <span className="flex h-6 w-6 items-center justify-center rounded-full border border-border/80 bg-background/60 text-accent transition-colors duration-300 group-hover:border-accent/40">
                <ArrowUpRight
                  size={12}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </span>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
