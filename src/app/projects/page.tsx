import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AdminHotkey } from "@/components/admin-hotkey";
import { Footer } from "@/components/footer";
import { Navigation } from "@/components/navigation";
import { ProjectList, ProjectsFooter } from "@/components/projects";
import { Reveal } from "@/components/ui/reveal";
import { getPortfolio } from "@/lib/portfolio-store";

// Keep the archive in sync with admin saves, which write to data/portfolio.json.
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getPortfolio();

  return {
    title: `All Projects — ${content.profile.name}`,
    description: content.projects.header.description,
  };
}

export default async function ProjectsArchivePage() {
  const content = await getPortfolio();
  const projects = content.projects.items;

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:tracking-wider focus:text-accent-foreground"
      >
        Skip to content
      </a>
      <div aria-hidden="true" className="noise" />
      <AdminHotkey />
      <Navigation
        content={content.navigation}
        profile={content.profile}
        homePath="/"
      />

      <main id="main">
        <section className="relative overflow-hidden pb-14 pt-32 md:pb-20 md:pt-40">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="absolute left-1/2 top-0 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-accent/[0.07] blur-[150px]" />
            <div className="mask-fade bg-grid absolute inset-0 opacity-[0.14]" />
          </div>

          <div className="relative mx-auto max-w-7xl px-6">
            <Reveal>
              <Link
                href="/#projects"
                className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-foreground"
              >
                <ArrowLeft
                  size={13}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:-translate-x-0.5"
                />
                Back to portfolio
              </Link>
            </Reveal>

            <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
              <Reveal className="lg:col-span-7">
                <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
                  <span className="text-accent">Archive</span>
                  <span aria-hidden="true" className="h-px w-8 bg-border" />
                  <span>{content.projects.header.label}</span>
                </div>
                <h1 className="mt-6 font-display text-5xl font-medium leading-[0.98] tracking-[-0.04em] text-balance text-foreground sm:text-6xl lg:text-7xl">
                  All projects<span className="text-muted-foreground">.</span>
                </h1>
              </Reveal>

              <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
                <p className="max-w-md text-base leading-relaxed text-muted-foreground">
                  {content.projects.header.description}
                </p>
                <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground/70">
                  {projects.length} {projects.length === 1 ? "project" : "projects"}{" "}
                  · Complete archive
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        <section aria-label="All projects" className="relative pb-24 md:pb-32">
          <div className="mx-auto max-w-7xl px-6">
            <ProjectList items={projects} />
            <ProjectsFooter content={content.projects} profile={content.profile} />
          </div>
        </section>
      </main>

      <Footer
        content={content.footer}
        profile={content.profile}
        navigation={content.navigation}
        homePath="/"
      />
    </>
  );
}
