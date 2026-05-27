import { PageHero } from "@/components/ui/section-heading";
import {
  PillarServicesSection,
  SupportingServicesSection,
} from "@/components/sections/services-section";
import { TrustSignalsSection } from "@/components/sections/trust-section";
import { CtaSection } from "@/components/sections/cta-section";
import { TrustBar } from "@/components/sections/trust-section";
import { getAllServices, getSiteContent } from "@/lib/content";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Services de déménagement, transport, nettoyage & rénovation",
  description:
    "Découvrez les services Fortiva Services à Genève : déménagement, transport de marchandises, nettoyage, rénovation et prestations complémentaires. Devis gratuit pour particuliers et professionnels.",
  path: "/services",
});

export default function ServicesPage() {
  const site = getSiteContent();
  const services = getAllServices();
  const { pillars, complementary, trust } = site.servicesPage;

  return (
    <>
      <PageHero
        eyebrow={site.servicesPage.hero.eyebrow}
        headline={site.servicesPage.hero.headline}
        subheadline={site.servicesPage.hero.subheadline}
      />
      <TrustBar items={site.trustBar} />
      <PillarServicesSection
        eyebrow={pillars.eyebrow}
        headline={pillars.headline}
        description={pillars.description}
        services={services}
      />
      <SupportingServicesSection
        eyebrow={complementary.eyebrow}
        headline={complementary.headline}
        description={complementary.description}
      />
      <TrustSignalsSection
        eyebrow={trust.eyebrow}
        headline={trust.headline}
        items={trust.items}
      />
      <CtaSection
        headline={site.home.cta.headline}
        description={site.home.cta.description}
        button={site.home.cta.button}
        note={site.home.cta.note}
      />
    </>
  );
}
