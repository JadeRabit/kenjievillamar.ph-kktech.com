import type { Metadata } from "next";
import { Navigation } from "@/components/navigation";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Skills } from "@/components/skills";
import { Projects } from "@/components/projects";
import { Experience } from "@/components/experience";
import { Services } from "@/components/services";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { AdminHotkey } from "@/components/admin-hotkey";
import { getPortfolio } from "@/lib/portfolio-store";

// Content is file-backed, so read it on every request. Admin saves call
// revalidatePath("/") as a second layer of freshness for hosted runtimes.
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getPortfolio();

  return {
    title: content.seo.title,
    description: content.seo.description,
    keywords: content.seo.keywords,
  };
}

export default async function Home() {
  const content = await getPortfolio();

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
      <Navigation content={content.navigation} profile={content.profile} />
      <main id="main">
        <Hero content={content.hero} />
        <About content={content.about} profile={content.profile} />
        <Skills content={content.skills} />
        <Projects content={content.projects} profile={content.profile} />
        <Experience content={content.experience} />
        <Services content={content.services} />
        <Contact content={content.contact} profile={content.profile} />
      </main>
      <Footer
        content={content.footer}
        profile={content.profile}
        navigation={content.navigation}
      />
    </>
  );
}
