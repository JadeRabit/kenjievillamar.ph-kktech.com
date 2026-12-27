import type { Metadata } from "next";
import { AdminHotkey } from "@/components/admin-hotkey";
import { Footer } from "@/components/footer";
import { Navigation } from "@/components/navigation";
import { PricingBoard } from "@/components/pricing-board";
import {
  ServicesCta,
  ServicesHero,
  ServicesIndex,
} from "@/components/services-catalog";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { getExchangeRate } from "@/lib/currency";
import { getPortfolio } from "@/lib/portfolio-store";

// Content is file-backed and the exchange rate is refreshed server-side, so
// read both on each request. Admin saves revalidate this route as well.
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getPortfolio();

  return {
    title: `Services & Pricing — ${content.profile.name}`,
    description: content.services.page.header.description,
    keywords: [
      ...content.seo.keywords,
      "services",
      "pricing",
      "web development packages",
      "media buying",
      "graphic design",
      "seo",
    ],
  };
}

export default async function ServicesPage() {
  const [content, exchangeRate] = await Promise.all([
    getPortfolio(),
    getExchangeRate(),
  ]);
  const { services, profile, navigation, footer } = content;
  const packageCount = services.pricingGroups.reduce(
    (total, group) => total + group.packages.length,
    0,
  );
  const firstName = profile.shortName.split(" ")[0] || profile.shortName;
  const pricingHeader = services.page.pricingHeader;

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
        content={navigation}
        profile={profile}
        homePath="/"
        activePage="services"
      />

      <main id="main">
        <ServicesHero
          page={services.page}
          profile={profile}
          serviceCount={services.items.length}
          packageCount={packageCount}
          groupCount={services.pricingGroups.length}
        />

        <ServicesIndex content={services} />

        <section id="pricing" className="relative scroll-mt-24 pb-4">
          <div className="mx-auto max-w-7xl px-6">
            <Reveal>
              <SectionHeader
                index={pricingHeader.index}
                label={pricingHeader.label}
                title={
                  <>
                    {pricingHeader.title}{" "}
                    <span className="text-muted-foreground">
                      {pricingHeader.accent}
                    </span>
                  </>
                }
                description={pricingHeader.description}
              />
            </Reveal>
          </div>

          <PricingBoard
            groups={services.pricingGroups}
            email={profile.email}
            firstName={firstName}
            note={services.page.pricingNote}
            exchangeRate={exchangeRate}
          />
        </section>

        <ServicesCta
          cta={services.page.cta}
          profile={profile}
          homePath="/"
        />
      </main>

      <Footer
        content={footer}
        profile={profile}
        navigation={navigation}
        homePath="/"
      />
    </>
  );
}
