import { ArrowUpRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { Reveal } from "@/components/ui/reveal";
import type { Portfolio } from "@/lib/portfolio-schema";

export const Skills = ({ content }: { content: Portfolio["skills"] }) => {
  return (
    <section
      id="skills"
      className="relative scroll-mt-24 border-y border-border/60 bg-surface/60 py-24 md:py-32"
    >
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

        <div className="grid gap-x-16 md:grid-cols-2">
          {content.items.map((skill, index) => (
            <Reveal key={`${skill.name}-${index}`} delay={(index % 5) * 0.04}>
              <div className="group flex items-center gap-5 border-b border-border/60 py-5 md:py-6">
                <span className="w-6 shrink-0 font-mono text-[10px] text-muted-foreground/60">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-col gap-1 sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-between sm:gap-x-4 sm:gap-y-1">
                    <h3 className="font-display text-xl font-medium tracking-tight text-foreground transition-colors duration-300 group-hover:text-accent md:text-2xl">
                      {skill.name}
                    </h3>
                    <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground">
                      {skill.category}
                    </span>
                  </div>
                </div>
                <ArrowUpRight
                  size={16}
                  aria-hidden="true"
                  className="shrink-0 text-accent opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                />
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-14 flex flex-col gap-6 border-t border-border/70 pt-8 md:flex-row md:items-center md:justify-between">
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
              {content.footerNote}
            </p>
            <div className="flex flex-wrap gap-2">
              {content.extras.map((item, index) => (
                <span
                  key={`${item}-${index}`}
                  className="rounded-full border border-border/70 px-3 py-1.5 font-mono text-[10px] text-muted-foreground"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
