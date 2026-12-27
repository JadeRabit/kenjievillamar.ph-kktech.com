import { SectionHeader } from "@/components/ui/section-header";
import { Reveal } from "@/components/ui/reveal";
import type { Portfolio } from "@/lib/portfolio-schema";

export const Experience = ({
  content,
}: {
  content: Portfolio["experience"];
}) => {
  return (
    <section
      id="experience"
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

        <div className="border-t border-border/70">
          {content.items.map((entry, index) => (
            <Reveal
              key={`${entry.period}-${index}`}
              delay={index * 0.05}
            >
              <div className="group grid gap-4 border-b border-border/70 py-8 transition-colors duration-300 hover:bg-white/[0.02] md:grid-cols-12 md:gap-8 md:px-4">
                <div className="md:col-span-3">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                    {entry.period}
                  </p>
                  <span className="mt-3 inline-block rounded-full border border-border/70 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.22em] text-muted-foreground">
                    {entry.type}
                  </span>
                </div>

                <div className="md:col-span-9">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-2xl font-medium tracking-[-0.02em] text-foreground transition-colors duration-300 group-hover:text-accent md:text-3xl">
                      {entry.role}
                    </h3>
                    <span
                      aria-hidden="true"
                      className="mt-1 hidden font-mono text-[10px] text-muted-foreground/40 md:block"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                    {entry.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
